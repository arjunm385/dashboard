import fs from 'fs';
import path from 'path';
import yaml from 'yaml';

export async function GET() {
    try {
        // Determine the path to the readme.md file
        // Assuming ui-dashboard is side-by-side with demo project
        const readmePath = path.join(process.cwd(), '..', 'demo', 'readme.md');

        if (!fs.existsSync(readmePath)) {
            return Response.json({ error: 'readme.md not found in demo project' }, { status: 404 });
        }

        const readmeContent = fs.readFileSync(readmePath, 'utf8');

        // Extract the YAML block using a regular expression
        // Looks for ```yaml:local-deploy-config and extracts everything until the next ```
        const yamlRegex = /```yaml:local-deploy-config([\s\S]*?)```/;
        const match = readmeContent.match(yamlRegex);

        if (!match || match.length < 2) {
            return Response.json({ error: 'Deployment configuration block not found in readme.md' }, { status: 404 });
        }

        const yamlString = match[1].trim();

        // Parse the YAML string into a JavaScript object
        const config = yaml.parse(yamlString);

        return Response.json({ config });
    } catch (error) {
        console.error('Error parsing readme.md:', error);
        return Response.json({ error: 'Failed to parse configuration' }, { status: 500 });
    }
}
