# K8S Learning

## Replica Set

This component ensure that the number of pods it manages keep at the desired count spining new pods or killing existing ones until it reaches the configured value.

## Deployment

This component manages a replica set and provide rollout strategies for new pod version.
There are two rollout strategies RollingUpgrade and Reacreate.
The rolling upgrade is the most suitable for most cases because it ensure that at least a configured amount of pods will be available during the rollout.
The process can be configured with an interval to ensure all pods are healthy.

## Deamon Set

This component is quite similar to replica set but is used when you want pods it manages be present in every node in the cluster. Replica set on the other hand coulbe be alocated in a single node.
The use case for this component is data extraction, log ingestion or other management tools that can run in the background.

## Ingress

Route external traffic to the pods inside the cluster.
In production environment is commom to have a single ingress for all services, that is because a ingress in a cloud based hosting could generate costs because it create load balancers that could be charged.
