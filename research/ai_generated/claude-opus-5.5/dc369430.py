def _resolve_context(
    cli: "BaseCommand", ctx_args: t.Dict[str, t.Any], prog_name: str, args: t.List[str]
) -> "Context":
    ctx_args["resilient_parsing"] = True
    ctx = cli.make_context(prog_name, args.copy(), **ctx_args)
    args = ctx.protected_args + ctx.args

    while args:
        command = ctx.command

        if not isinstance(command, MultiCommand):
            break

        if not command.chain:
            name, cmd, args = command.resolve_command(ctx, args)
            if cmd is None:
                return ctx
            ctx = cmd.make_context(name, args, parent=ctx, resilient_parsing=True)
            args = ctx.protected_args + ctx.args
            continue

        # Chained groups: each subcommand parses only what it needs and leaves
        # the rest for the next one in the chain.
        sub_ctx = ctx
        while args:
            name, cmd, args = command.resolve_command(ctx, args)
            if cmd is None:
                return ctx
            sub_ctx = cmd.make_context(
                name,
                args,
                parent=ctx,
                allow_extra_args=True,
                allow_interspersed_args=False,
                resilient_parsing=True,
            )
            args = sub_ctx.args

        ctx = sub_ctx
        args = [*sub_ctx.protected_args, *sub_ctx.args]

    return ctx