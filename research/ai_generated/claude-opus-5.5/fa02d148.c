/* Insert a newline at the cursor, splitting the current row if the cursor
 * is in the middle of it, and move the cursor to the start of the new line. */
void editorInsertNewline(void) {
    int filerow = E.rowoff + E.cy;
    int filecol = E.coloff + E.cx;
    erow *row = (filerow >= E.numrows) ? NULL : &E.row[filerow];

    if (!row) {
        /* Past the end of the file: just append an empty row. */
        if (filerow == E.numrows) {
            editorInsertRow(filerow, "", 0);
            goto fixcursor;
        }
        return;
    }

    /* Clamp the cursor if it sits beyond the end of the row. */
    if (filecol >= row->size) filecol = row->size;

    if (filecol == 0) {
        editorInsertRow(filerow, "", 0);
    } else {
        editorInsertRow(filerow + 1, row->chars + filecol, row->size - filecol);

        /* editorInsertRow may realloc E.row, so re-fetch the pointer. */
        row = &E.row[filerow];
        row->chars[filecol] = '\0';
        row->size = filecol;
        editorUpdateRow(row);
    }

fixcursor:
    if (E.cy == E.screenrows - 1) {
        E.rowoff++;
    } else {
        E.cy++;
    }
    E.cx = 0;
    E.coloff = 0;
}
