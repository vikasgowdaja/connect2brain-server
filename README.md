# Git Branch Naming Convention (Jira Standard)

Here are **clean, standard, industry-style Git branch naming conventions** based on **Jira ticket IDs + feature type** — used in most enterprise teams (Agile/Scrum, GitFlow, Trunk-based).

## Recommended Git Branch Naming Convention

### Format
```
<type>/<JIRA-TICKET-ID>-<short-feature-description>
```

### Examples
```
feature/AA-265-optimize-api-calls
bugfix/AA-158-assessment-loading-fix
hotfix/AA-125-prod-crash-on-submit
task/AA-300-update-prettier-config
chore/AA-210-refactor-submission-service
```

## Common Branch Types

| Type         | When to Use                               | Example                                 |
| ------------ | ----------------------------------------- | --------------------------------------- |
| feature/     | New feature or enhancement                | feature/AA-265-optimize-api-calls       |
| bugfix/      | Bug from QA or dev                        | bugfix/AA-158-submit-button-disabled    |
| hotfix/      | Urgent production fix                     | hotfix/AA-125-prod-grade-not-updating   |
| task/        | Non-feature work (doc update, small task) | task/AA-300-add-logging                 |
| chore/       | Cleanup, formatting, refactoring          | chore/AA-210-refactor-cache-layer       |
| release/     | Release branch for versioning             | release/6.2.1                            |

## Why include the Jira ticket ID?

- Easy traceability
- Jira auto-links commits, PRs, and deployments
- Clear context in PR reviews
- Avoids ambiguous branch names

## Best Practices

- Use kebab-case for the description (optimize-api-calls)
- Keep description short but meaningful
- Avoid long sentences (max 4–5 words)
- Never start a branch without a Jira ID in enterprise projects

## Sample Real-Life Branch Names

```
feature/AA-350-enable-ai-feedback-toggle
bugfix/AA-412-fix-view-submission-cache
hotfix/AA-420-publish-finalize-loop-fix
task/AA-395-update-webpack-config
chore/AA-401-prettier-format-all-files
```
