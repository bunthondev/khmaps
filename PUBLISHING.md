# Publishing Guide

This guide will help you publish the `khmaps` package to npm.

## Prerequisites

1. **npm Account**: Create an account at https://www.npmjs.com/signup
2. **npm CLI**: Make sure you have npm installed
3. **Git Repository**: (Optional) Set up a GitHub repository for your package

## Step 1: Update Package Information

Edit `package.json` and update:

```json
{
  "name": "khmaps",  // Or your preferred package name
  "author": "bunthondev",
  "repository": {
    "type": "git",
    "url": "https://github.com/bunthondev/khmaps"
  }
}
```

**Check package name availability:**
```bash
npm search khmaps
```

If the name is taken, choose a unique name like `@yourusername/khmaps`.

## Step 2: Install Dependencies

```bash
cd packages/khmaps
npm install
```

## Step 3: Build the Package

```bash
npm run build
```

This will create the `dist` folder with compiled JavaScript and TypeScript definitions.

## Step 4: Test Locally (Optional)

Test your package locally before publishing:

```bash
# In the package directory
npm link

# In your test project
npm link khmaps
```

## Step 5: Login to npm

```bash
npm login
```

Enter your npm credentials when prompted.

## Step 6: Publish to npm

### For Public Package (Free)

```bash
npm publish
```

### For Scoped Package

If using a scoped name like `@yourusername/khmaps`:

```bash
npm publish --access public
```

## Step 7: Verify Publication

Visit your package page:
```
https://www.npmjs.com/package/khmaps
```

## Updating the Package

When you make changes:

1. **Update version** in `package.json`:
   ```bash
   npm version patch  # For bug fixes (1.0.0 -> 1.0.1)
   npm version minor  # For new features (1.0.0 -> 1.1.0)
   npm version major  # For breaking changes (1.0.0 -> 2.0.0)
   ```

2. **Rebuild**:
   ```bash
   npm run build
   ```

3. **Publish**:
   ```bash
   npm publish
   ```

## Best Practices

1. **Version Control**: Use semantic versioning (semver)
2. **Testing**: Test thoroughly before publishing
3. **Documentation**: Keep README up to date
4. **Changelog**: Document changes in each version
5. **Git Tags**: Tag releases in git
   ```bash
   git tag v1.0.0
   git push --tags
   ```

## Troubleshooting

### Package name already taken
- Use a scoped package: `@yourusername/package-name`
- Choose a different unique name

### Permission denied
- Make sure you're logged in: `npm whoami`
- Check you have publish rights for scoped packages

### Build errors
- Check TypeScript configuration
- Ensure all peer dependencies are installed
- Run `npm run build` to see detailed errors

## Unpublishing (Use with Caution)

To unpublish a version within 72 hours:
```bash
npm unpublish khmaps@1.0.0
```

**Note**: Unpublishing is discouraged and only available for 72 hours after publishing.

## Package Maintenance

- **Deprecate a version**:
  ```bash
  npm deprecate khmaps@1.0.0 "Please upgrade to 1.0.1"
  ```

- **View package info**:
  ```bash
  npm info khmaps
  ```

## Getting Help

- npm documentation: https://docs.npmjs.com/
- npm support: https://www.npmjs.com/support
