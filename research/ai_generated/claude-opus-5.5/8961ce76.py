def get_app_dir(app_name: str, roaming: bool = True, force_posix: bool = False) -> str:


    def _posixify(name: str) -> str:
        return "-".join(name.split()).lower()

    if not app_name:
        raise ValueError("app_name must be a non-empty string")

    if sys.platform.startswith("win"):
        env_var = "APPDATA" if roaming else "LOCALAPPDATA"
        base = os.environ.get(env_var) or os.path.expanduser("~")
        return os.path.join(base, app_name)

    if force_posix:
        return os.path.join(os.path.expanduser("~"), f".{_posixify(app_name)}")

    if sys.platform == "darwin":
        return os.path.join(
            os.path.expanduser("~/Library/Application Support"), app_name
        )

    config_home = os.environ.get("XDG_CONFIG_HOME") or os.path.expanduser("~/.config")
    return os.path.join(config_home, _posixify(app_name))
