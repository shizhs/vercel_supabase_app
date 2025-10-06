<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

<!-- GIT VERSION MANAGEMENT INSTRUCTIONS -->
IMPORTANT: Use git for version control and create checkpoints throughout development:
- Create feature branches for major changes: `git checkout -b feature/feature-name`
- Commit frequently with descriptive messages: `git commit -m "feat: add user authentication"`
- Create tags for stable versions: `git tag -a v1.0.0 -m "Initial release with Supabase auth"`
- Push branches for backup: `git push origin feature-name`
- Use conventional commit messages: feat, fix, docs, style, refactor, test, chore
- Before major changes, create a backup branch: `git checkout -b backup/before-major-change`
- Always commit working state before experimenting with new features

- [x] Verify that the copilot-instructions.md file in the .github directory is created.

- [x] Clarify Project Requirements
	<!-- Next.js project with TypeScript, JWT authentication, role-based access (admin/customer), middleware protection -->

- [x] Scaffold the Project
	<!-- Next.js project created with TypeScript, Tailwind CSS, ESLint, App Router, and src directory structure -->

- [x] Customize the Project
	<!-- JWT authentication system with admin/customer roles and middleware protection implemented -->

- [x] Install Required Extensions
	<!-- No specific extensions required for this setup -->

- [x] Compile the Project
	<!-- Install dependencies and verify project builds successfully -->

- [x] Create and Run Task
	<!-- Create development task for Next.js application -->

- [x] Launch the Project
	<!-- Launch development server -->

- [x] Ensure Documentation is Complete
	<!-- Updated README.md with authentication setup instructions and project completed -->