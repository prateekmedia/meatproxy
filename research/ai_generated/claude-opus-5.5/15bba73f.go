// stack returns a formatted stack trace, skipping the given number of
// frames, with the source line for each frame where available.
func stack(skip int) []byte {
	var (
		unknown = []byte("???")
		dot     = []byte(".")
		slash   = []byte("/")
	)

	sourceLine := func(lines [][]byte, n int) []byte {
		n-- // stack traces are 1-indexed
		if n < 0 || n >= len(lines) {
			return unknown
		}
		return bytes.TrimSpace(lines[n])
	}

	function := func(pc uintptr) []byte {
		fn := runtime.FuncForPC(pc)
		if fn == nil {
			return unknown
		}

		name := []byte(fn.Name())
		if lastSlash := bytes.LastIndex(name, slash); lastSlash >= 0 {
			name = name[lastSlash+1:]
		}
		if period := bytes.Index(name, dot); period >= 0 {
			name = name[period+1:]
		}

		return []byte(strings.ReplaceAll(string(name), "·", "."))
	}

	if skip < 0 {
		skip = 0
	}

	buf := new(bytes.Buffer)
	var lines [][]byte
	var lastFile string

	for i := skip; ; i++ {
		pc, file, line, ok := runtime.Caller(i)
		if !ok {
			break
		}

		fmt.Fprintf(buf, "%s:%d (0x%x)\n", file, line, pc)

		if file != lastFile {
			data, err := os.ReadFile(file)
			if err != nil {
				lines = nil
			} else {
				lines = bytes.Split(data, []byte{'\n'})
			}
			lastFile = file
		}

		fmt.Fprintf(buf, "\t%s: %s\n", function(pc), sourceLine(lines, line))
	}

	return buf.Bytes()
}