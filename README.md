# Build Applications with GitHub Copilot Agent Mode

<img src="https://octodex.github.com/images/Professortocat_v2.png" align="right" height="200px" />

Hey saratmanohar!

Mona here. I'm done preparing your exercise. Hope you enjoy! 💚

Remember, it's self-paced so feel free to take a break! ☕️

[![](https://img.shields.io/badge/Go%20to%20Exercise-%E2%86%92-1f883d?style=for-the-badge&logo=github&labelColor=197935)](https://github.com/saratmanohar/skills-build-applications-w-copilot-agent-mode/issues/1)

## Frontend environment variables
The React frontend uses Vite environment variables to build the backend API host.

- `VITE_CODESPACE_NAME` must be defined in `octofit-tracker/frontend/.env.local` or another `.env.*` file.

Example:

```env
VITE_CODESPACE_NAME=your-codespace-name
```

If `VITE_CODESPACE_NAME` is unset, the app safely falls back to `http://localhost:8000` and avoids invalid `https://undefined-8000.app.github.dev` URLs.

