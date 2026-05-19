import { createRouter } from '@backstage/plugin-api-docs-backend';
import { Router } from 'express';
import { PluginEnvironment } from '../types';
import AWS from 'aws-sdk';

export async function createAwsEksOverviewPlugin(env: PluginEnvironment): Promise<Router> {
  const eks = new AWS.EKS({ region: env.config.getString('aws.region') });

  return await createRouter({
    logger: env.logger,
    config: env.config,
    discovery: env.discovery,
    identity: env.identity,
    permissions: env.permissions,
    reader: env.reader,
    apis: [
      {
        apiId: 'aws-eks-overview',
        routes: async (router) => {
          router.get('/api/aws-eks-overview/clusters', async (req, res) => {
            try {
              const clusterName = 'devops-poc';
              const data = await eks.describeCluster({ name: clusterName }).promise();
              const { status, version, endpoint } = data.cluster!;
              const nodeCount = data.cluster!.nodegroupInfo.length;

              res.json({
                clusterName,
                status,
                version,
                nodeCount,
                endpoint,
              });
            } catch (error) {
              env.logger.error(`Error fetching EKS cluster details: ${error}`);
              res.status(500).json({ error: 'Failed to fetch EKS cluster details' });
            }
          });
        },
      },
    ],
  });
}

### Explanation of How to Wire It into the Backstage Backend

1. **Create a New Plugin File**:
   - Create a new file named `aws-eks-overview-backend.ts` in your plugin directory.

2. **Export the Plugin Function**:
   - Export the `createAwsEksOverviewPlugin` function from this file.

3. **Register the Plugin in `backend.ts`**:
   - Open the `backend.ts` file located at the root of your Backstage backend.
   - Import the `createAwsEksOverviewPlugin` function.
   - Register the plugin using the `createRouter` function provided by the `@backstage/plugin-api-docs-backend` package.

Here is an example of how to do this:

// backend.ts

import { createBackend } from '@backstage/backend-defaults';
import { AwsEksOverviewPlugin } from './plugins/aws-eks-overview';

const backend = createBackend();

backend.addRouter('/api', await AwsEksOverviewPlugin.create());

backend.start();

### Notes:
- Ensure that the `aws.region` configuration is set in your `app-config.yaml`.
- The AWS credentials should be configured properly to allow access to the EKS service.
- Error handling is included to catch and log any issues that occur during the API call.

This setup will create a new endpoint `/api/aws-eks-overview/clusters` that returns details about the specified EKS cluster.