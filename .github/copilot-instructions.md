# GitHub Copilot Instructions

This document provides guidance for AI coding agents working with the React + Vite project.

## Project Overview

This project is set up using React and Vite, featuring Hot Module Replacement (HMR) and ESLint rules.

## Key Plugins

- **[@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react)**: Utilizes Babel for Fast Refresh.
- **[@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc)**: Utilizes SWC for Fast Refresh.

## React Compiler

The React Compiler is disabled by default due to performance considerations. Refer to the [documentation](https://react.dev/learn/react-compiler/installation) for enabling it.

## ESLint Configuration

For production applications, it is recommended to use TypeScript with type-aware lint rules. See the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for integration details.

## Architecture and Workflows

- The project follows a component-based architecture typical of React applications.
- Components are organized in the `src/components` directory.
- State management can be handled using React's built-in hooks or external libraries like Redux.

## Development Workflow

1. **Setup**: Clone the repository and install dependencies using `npm install`.
2. **Development**: Start the development server with `npm run dev`.
3. **Testing**: Run tests using `npm test`.
4. **Build**: Create a production build with `npm run build`.

## Integration Points

- The project integrates with various APIs for data fetching.
- Ensure to handle asynchronous operations properly using async/await or Promises.
- Follow best practices for error handling and user feedback.

## Additional Recommendations

- Consider using React Router for navigation within the application.
- Utilize context API or Redux for global state management if the application grows in complexity.
- Implement unit tests for components using testing libraries like Jest and React Testing Library.
- Regularly update dependencies to keep the project secure and performant.
- Document components and APIs for better maintainability and onboarding of new developers.

## Additional Insights

- Ensure to follow the ESLint rules defined in the project to maintain code quality and consistency.
- Consider implementing a CI/CD pipeline for automated testing and deployment.
- Use TypeScript for better type safety and developer experience as the project scales.
- Regularly review and refactor code to improve maintainability and performance.
- Engage with the community for feedback and contributions to enhance the project further.
