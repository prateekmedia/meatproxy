def write_dl(
    self,
    rows: t.Sequence[t.Tuple[str, str]],
    col_max: int = 30,
    col_spacing: int = 2,
) -> None:
    if not rows:
        return

    if any(len(row) != 2 for row in rows):
        raise TypeError("Expected two columns for definition list")
    if col_max < 1 or col_spacing < 0:
        raise ValueError("col_max must be >= 1 and col_spacing must be >= 0")


    for term, definition in rows:
        self.write(f"{indent}{term}")

        if not definition:
            self.write("\n")
            continue

        if len(term) <= first_col - col_spacing:
            self.write(" " * (first_col - len(term)))
        else:
            # Term is too wide: put the definition on its own line.
            self.write("\n")
            self.write(" " * (first_col + self.current_indent))


        self.write(f"{lines[0]}\n")
        for line in lines[1:]:
            self.write(f"{' ' * (first_col + self.current_indent)}{line}\n")
