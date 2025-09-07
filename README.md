# Contributing to Online Shop Frontend

Thanks for your interest in contributing! Follow these steps to make your contributions smoothly.

---

## 🚀 Contribution Workflow

1. **Fork the repository on GitHub**
    - Click the “Fork” button at the top right of this page.

2. **Clone your forked repository**
    ```bash
    git clone https://github.com/<your-username>/onlineshop-frontend.git
    cd onlineshop-frontend
    ```

3. **Add the original repository as an upstream remote**
    ```bash
    git remote add upstream https://github.com/Anupam-Sharma_syne/onlineshop-frontend.git
    ```

4. **Sync your local repository with the upstream `main` branch**
    ```bash
    git fetch upstream
    git checkout main
    git merge upstream/main
    ```

5. **Create and switch to a new branch for your changes**
    ```bash
    git checkout -b <your-feature-branch>
    ```

6. **Make your changes**
    - Edit or add files as needed.

7. **Stage and commit your changes**
    ```bash
    git add .
    git commit -m "Describe the changes you made"
    ```

8. **Push your branch to your forked repository**
    ```bash
    git push origin <your-feature-branch>
    ```

9. **Create a Pull Request**
    - Visit your fork on GitHub.
    - Click `Compare & pull request`.
    - Choose your branch, add a meaningful description, and submit.

---

## 🛠 Quick Branching Script

Optionally, you (or your contributors) can use this Bash script to automate most steps:

Save the following as **contribute.sh** and run it inside your project directory:
```bash
#!/bin/bash

echo "Enter the name of your new feature branch (no spaces):"
read branch

echo "Fetching latest updates from upstream..."
git fetch upstream

echo "Switching to main branch..."
git checkout main

echo "Merging upstream/main into your local main..."
git merge upstream/main

echo "Creating and switching to new branch: $branch"
git checkout -b $branch

echo "Now make your changes, then run:"
echo "  git add ."
echo "  git commit -m \"Your commit message\""
echo "  git push origin $branch"
echo "Then create a Pull Request on GitHub."

echo "Happy contributing!"
