# Docker and Kubernetes Interview Questions and Answers

> Related: [Microservices](../microservices/README.md) · [System Design](../system-design/README.md)

Questions and answers on containers, Docker, Docker Compose and Kubernetes, ordered from basic to advanced. Commands and manifests target current releases (Docker Engine with BuildKit and Compose v2, Kubernetes 1.30 and later). Check your cluster's version before relying on version-specific features.

## Table of Contents

- [Basic](#basic)
  - [1. What is Docker and how do containers differ from virtual machines?](#1-what-is-docker-and-how-do-containers-differ-from-virtual-machines)
  - [2. What is the difference between an image and a container?](#2-what-is-the-difference-between-an-image-and-a-container)
  - [3. What is a Dockerfile and what are its key instructions?](#3-what-is-a-dockerfile-and-what-are-its-key-instructions)
  - [4. What is the difference between CMD and ENTRYPOINT?](#4-what-is-the-difference-between-cmd-and-entrypoint)
  - [5. How do image layers and the build cache work?](#5-how-do-image-layers-and-the-build-cache-work)
  - [6. What are Docker volumes and bind mounts?](#6-what-are-docker-volumes-and-bind-mounts)
  - [7. How does Docker networking work?](#7-how-does-docker-networking-work)
  - [8. What is Docker Compose?](#8-what-is-docker-compose)
  - [9. What is Kubernetes and what are its main components?](#9-what-is-kubernetes-and-what-are-its-main-components)
  - [10. What is the difference between Docker and Kubernetes?](#10-what-is-the-difference-between-docker-and-kubernetes)
  - [11. What are Pods, Deployments and Services?](#11-what-are-pods-deployments-and-services)
  - [12. What are ConfigMaps and Secrets?](#12-what-are-configmaps-and-secrets)
- [Intermediate](#intermediate)
  - [13. What are multi-stage builds and BuildKit?](#13-what-are-multi-stage-builds-and-buildkit)
  - [14. How do you pass secrets to a Docker build safely?](#14-how-do-you-pass-secrets-to-a-docker-build-safely)
  - [15. How do you harden a container image and its runtime?](#15-how-do-you-harden-a-container-image-and-its-runtime)
  - [16. What are the Kubernetes Service types?](#16-what-are-the-kubernetes-service-types)
  - [17. What is the difference between Ingress and the Gateway API?](#17-what-is-the-difference-between-ingress-and-the-gateway-api)
  - [18. What are liveness, readiness and startup probes?](#18-what-are-liveness-readiness-and-startup-probes)
  - [19. What are resource requests and limits, and what are QoS classes?](#19-what-are-resource-requests-and-limits-and-what-are-qos-classes)
  - [20. How do rolling updates and rollbacks work?](#20-how-do-rolling-updates-and-rollbacks-work)
  - [21. When do you use StatefulSet, DaemonSet, Job and CronJob?](#21-when-do-you-use-statefulset-daemonset-job-and-cronjob)
  - [22. How does persistent storage work in Kubernetes?](#22-how-does-persistent-storage-work-in-kubernetes)
  - [23. What are namespaces and how does RBAC work?](#23-what-are-namespaces-and-how-does-rbac-work)
  - [24. How do HPA and VPA work?](#24-how-do-hpa-and-vpa-work)
- [Advanced](#advanced)
  - [25. How do you control Pod scheduling?](#25-how-do-you-control-pod-scheduling)
  - [26. What is a NetworkPolicy?](#26-what-is-a-networkpolicy)
  - [27. How do you enforce Pod security now that PodSecurityPolicy is gone?](#27-how-do-you-enforce-pod-security-now-that-podsecuritypolicy-is-gone)
  - [28. What is Helm and how does it differ from Kustomize?](#28-what-is-helm-and-how-does-it-differ-from-kustomize)
  - [29. How do you manage Secrets securely in production?](#29-how-do-you-manage-secrets-securely-in-production)
  - [30. How do you troubleshoot a failing Pod?](#30-how-do-you-troubleshoot-a-failing-pod)
  - [31. How do you achieve zero-downtime deployments and graceful shutdown?](#31-how-do-you-achieve-zero-downtime-deployments-and-graceful-shutdown)
  - [32. What are CRDs and Operators?](#32-what-are-crds-and-operators)
  - [33. What are sidecar containers and init containers?](#33-what-are-sidecar-containers-and-init-containers)

---

## Basic

### 1. What is Docker and how do containers differ from virtual machines?

Docker is a platform for building, shipping and running applications in containers. A container is an isolated process (or process tree) that has its own filesystem, network and process namespace. It is limited with cgroups and shares the host kernel.

| Feature | Container | Virtual machine |
|---------|-----------|-----------------|
| Kernel | Shared with host | Own guest OS kernel |
| Typical size | Tens to hundreds of MB | Often GBs |
| Startup | Usually under a second or a few seconds | Tens of seconds to minutes |
| Isolation | Namespaces and cgroups (weaker boundary) | Hypervisor (stronger boundary) |

```bash
docker run -d --name web -p 8080:80 nginx:1.28
docker ps
docker logs web
docker exec -it web sh
docker stop web && docker rm web
```

### 2. What is the difference between an image and a container?

An image is a read-only, layered template (filesystem plus metadata such as the default command). A container is a running (or stopped) instance of an image with a thin writable layer on top. Many containers can share the same image layers. Data in the writable layer is lost when the container is removed, so persistent data belongs in volumes.

```bash
docker pull nginx:1.28        # image
docker run -d --name n1 nginx:1.28   # container 1
docker run -d --name n2 nginx:1.28   # container 2, same image
```

### 3. What is a Dockerfile and what are its key instructions?

A Dockerfile is a text file of instructions that `docker build` uses to create an image.

```dockerfile
FROM node:24-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
ENV NODE_ENV=production
EXPOSE 3000
USER node
CMD ["node", "server.js"]
```

- `FROM`: base image. Pin a version tag (or a digest) rather than `latest`.
- `RUN`: executes a command at build time and creates a layer.
- `COPY`: copies files from the build context. Prefer it over `ADD`, which also extracts archives and fetches URLs.
- `ENV` / `ARG`: runtime environment variable / build-time variable. Do not pass secrets through either (see question 14).
- `EXPOSE`: documentation only. It does not publish a port. Use `-p` or Compose `ports`.
- `USER`: sets the user for later instructions and the container process.

### 4. What is the difference between CMD and ENTRYPOINT?

`ENTRYPOINT` defines the executable. `CMD` provides default arguments (or the default command when there is no `ENTRYPOINT`). Arguments after the image name in `docker run` replace `CMD` and are appended to `ENTRYPOINT`.

```dockerfile
ENTRYPOINT ["python", "app.py"]
CMD ["--port", "8080"]
```

`docker run img --port 9090` runs `python app.py --port 9090`.

Use the exec form (JSON array), not the shell form. The shell form wraps the command in `/bin/sh -c`, so your app is not PID 1 and may not receive `SIGTERM`, which delays shutdown by the stop timeout.

### 5. How do image layers and the build cache work?

Each `RUN`, `COPY` and `ADD` instruction creates a layer. Other instructions only add metadata. BuildKit reuses a cached layer when the instruction and its inputs are unchanged. Once one layer is invalidated, all later layers are rebuilt.

Order instructions from least to most frequently changing. Copy dependency manifests and install dependencies before copying source code, as in question 3. Use a `.dockerignore` file to keep `node_modules`, `.git` and secrets out of the build context.

```text
# .dockerignore
.git
node_modules
.env
*.log
```

### 6. What are Docker volumes and bind mounts?

| Type | Managed by | Use for |
|------|------------|---------|
| Named volume | Docker | Persistent data such as databases |
| Bind mount | Host path | Local development (source code), config files |
| tmpfs mount | Host memory | Sensitive or temporary data that must not hit disk |

```bash
docker volume create pgdata
docker run -d -v pgdata:/var/lib/postgresql/data postgres:17
docker run -d -v "$(pwd)/html:/usr/share/nginx/html:ro" nginx:1.28
docker run -d --tmpfs /tmp nginx:1.28
```

An anonymous volume (created by `VOLUME` in a Dockerfile or `-v /path`) has a random name and is easy to leave behind. Prefer named volumes.

### 7. How does Docker networking work?

| Driver | Behavior |
|--------|----------|
| `bridge` | Default on a single host. Containers on a user-defined bridge reach each other by container name through built-in DNS. The default `bridge` network has no name resolution. |
| `host` | Container shares the host network stack. No port mapping. |
| `none` | No networking. |
| `overlay` | Multi-host networking (Swarm). |

```bash
docker network create app-net
docker run -d --name db --network app-net postgres:17
docker run -d --name api --network app-net -p 3000:3000 my-api   # reaches db at db:5432
```

`-p 3000:3000` publishes a container port on the host. Containers on the same network need no published ports to talk to each other.

### 8. What is Docker Compose?

Compose defines and runs multi-container applications from a YAML file (`compose.yaml`). Use the Compose v2 CLI, `docker compose` (a space, not `docker-compose`). The top-level `version:` key is obsolete and ignored by Compose v2, so omit it.

```yaml
services:
  web:
    build: .
    ports:
      - "8080:3000"
    environment:
      DATABASE_URL: postgres://app:${DB_PASSWORD}@db:5432/app
    depends_on:
      db:
        condition: service_healthy
  db:
    image: postgres:17
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: ${DB_PASSWORD}
      POSTGRES_DB: app
    volumes:
      - db-data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U app"]
      interval: 5s
      timeout: 3s
      retries: 10

volumes:
  db-data:
```

```bash
docker compose up -d --build
docker compose ps
docker compose logs -f web
docker compose down          # add -v to also delete named volumes
```

`depends_on` without a `condition` only controls start order, not readiness. Compose is for development, testing and small single-host deployments. It does not provide cluster scheduling.

### 9. What is Kubernetes and what are its main components?

Kubernetes is an open-source container orchestrator. You declare the desired state, and controllers continuously reconcile the cluster toward it. It handles scheduling, service discovery, load balancing, self-healing, rolling updates and scaling.

```text
Control plane
├── kube-apiserver            (the only entry point; stores state in etcd)
├── etcd                      (consistent key-value store for cluster state)
├── kube-scheduler            (assigns Pods to nodes)
└── kube-controller-manager   (runs controllers, for example Deployment and Node)

Each worker node
├── kubelet                   (runs and monitors Pods through the container runtime)
├── kube-proxy                (implements Service routing; some CNIs replace it)
└── container runtime         (containerd or CRI-O, through the CRI)
```

```bash
kubectl create deployment web --image=nginx:1.28 --replicas=3
kubectl expose deployment web --port=80
kubectl get pods -o wide
```

### 10. What is the difference between Docker and Kubernetes?

Docker builds and runs containers on one host. Kubernetes schedules and manages containers across a cluster. They are complementary, not alternatives.

Kubernetes removed `dockershim` in version 1.24, so it no longer uses Docker Engine directly. Nodes use a CRI runtime such as containerd or CRI-O. Images built with Docker (OCI images) run unchanged on these runtimes.

### 11. What are Pods, Deployments and Services?

- **Pod**: the smallest deployable unit. One or more containers share a network namespace (one IP) and volumes. Pods are ephemeral and not self-replacing when created directly.
- **Deployment**: manages stateless Pods through ReplicaSets. Provides replicas, rolling updates and rollbacks.
- **Service**: a stable virtual IP and DNS name that load-balances to the Pods matched by a label selector.

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web
spec:
  replicas: 3
  selector:
    matchLabels:
      app: web
  template:
    metadata:
      labels:
        app: web
    spec:
      containers:
        - name: web
          image: nginx:1.28
          ports:
            - containerPort: 80
---
apiVersion: v1
kind: Service
metadata:
  name: web
spec:
  selector:
    app: web
  ports:
    - port: 80
      targetPort: 80
```

`spec.selector` of a Deployment is immutable and must match the Pod template labels. Pin image tags (never `latest`) so a rollout is reproducible.

### 12. What are ConfigMaps and Secrets?

A ConfigMap holds non-sensitive configuration. A Secret holds sensitive values. Both can be injected as environment variables or mounted as files.

```yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: app-config
data:
  LOG_LEVEL: info
---
apiVersion: v1
kind: Secret
metadata:
  name: app-secret
type: Opaque
stringData:            # plain text here; the API server stores it base64-encoded
  DB_PASSWORD: change-me
---
apiVersion: v1
kind: Pod
metadata:
  name: app
spec:
  containers:
    - name: app
      image: my-app:1.0.0
      envFrom:
        - configMapRef:
            name: app-config
      env:
        - name: DB_PASSWORD
          valueFrom:
            secretKeyRef:
              name: app-secret
              key: DB_PASSWORD
```

Secrets are base64-encoded, not encrypted. By default they are stored unencrypted in etcd. See question 29 for hardening. Environment variables are read at container start. Mounted files are updated eventually, but env vars are not, so restart Pods to pick up changes.

---

## Intermediate

### 13. What are multi-stage builds and BuildKit?

A multi-stage build uses several `FROM` stages. Build tools stay in early stages and only the artifacts you copy end up in the final image. This reduces size and attack surface. BuildKit is the default builder in current Docker Engine and Docker Desktop. It builds independent stages in parallel and supports cache and secret mounts.

```dockerfile
# syntax=docker/dockerfile:1
FROM golang:1.25 AS build
WORKDIR /src
COPY go.mod go.sum ./
RUN --mount=type=cache,target=/go/pkg/mod go mod download
COPY . .
RUN CGO_ENABLED=0 go build -o /out/app ./cmd/app

FROM gcr.io/distroless/static-debian12:nonroot
COPY --from=build /out/app /app
ENTRYPOINT ["/app"]
```

### 14. How do you pass secrets to a Docker build safely?

`ARG` and `ENV` values are stored in image metadata and layers, so anyone with the image can read them. Use BuildKit secret mounts instead. The secret is available only during that `RUN` and is not written to a layer.

```dockerfile
RUN --mount=type=secret,id=npmrc,target=/root/.npmrc npm ci
```

```bash
docker build --secret id=npmrc,src=$HOME/.npmrc -t my-app .
```

At runtime, inject secrets through the orchestrator (Kubernetes Secrets, Compose `secrets`) rather than baking them into the image.

### 15. How do you harden a container image and its runtime?

- Run as a non-root user (`USER 10001` or a distroless `:nonroot` image).
- Use minimal base images (distroless, Alpine or slim) and pin versions or digests.
- Scan images (for example Trivy or Docker Scout) and rebuild regularly.
- Drop capabilities, use a read-only root filesystem, and disallow privilege escalation.

```yaml
securityContext:
  runAsNonRoot: true
  runAsUser: 10001
  allowPrivilegeEscalation: false
  readOnlyRootFilesystem: true
  capabilities:
    drop: ["ALL"]
  seccompProfile:
    type: RuntimeDefault
```

This is a container-level `securityContext`. In Docker, the equivalents are `--user`, `--cap-drop ALL`, `--read-only` and `--security-opt no-new-privileges`.

### 16. What are the Kubernetes Service types?

| Type | Behavior |
|------|----------|
| `ClusterIP` (default) | Virtual IP reachable only inside the cluster |
| `NodePort` | Opens a port (30000-32767 by default) on every node and forwards to the Service |
| `LoadBalancer` | Provisions an external load balancer through the cloud provider (builds on NodePort/ClusterIP) |
| `ExternalName` | Returns a DNS CNAME. No proxying. |
| Headless (`clusterIP: None`) | No virtual IP. DNS returns the Pod IPs. Used with StatefulSets. |

Inside the cluster, a Service is reachable at `<service>.<namespace>.svc.cluster.local`. Services route only to Pods that are Ready.

### 17. What is the difference between Ingress and the Gateway API?

Ingress routes external HTTP(S) traffic to Services and needs an ingress controller to implement it. The Ingress API is stable but frozen, and many features depend on controller-specific annotations. Gateway API is its more expressive successor. It separates roles (GatewayClass for the infrastructure provider, Gateway for the cluster operator, HTTPRoute for application teams) and supports header matching, traffic splitting and non-HTTP routes. The core resources (`Gateway`, `HTTPRoute`) are GA in `gateway.networking.k8s.io/v1`.

The community `ingress-nginx` controller was retired in March 2026 and no longer receives fixes ([Kubernetes announcement](https://kubernetes.io/blog/2025/11/11/ingress-nginx-retirement/)). New designs usually choose Gateway API or a maintained controller. For the API gateway pattern itself (routing, auth, rate limiting at the edge, what not to put in a gateway), see [What is an API gateway?](../microservices/README.md#6-what-is-an-api-gateway)

```yaml
apiVersion: gateway.networking.k8s.io/v1
kind: HTTPRoute
metadata:
  name: web
spec:
  parentRefs:
    - name: public-gateway
  hostnames: ["app.example.com"]
  rules:
    - matches:
        - path:
            type: PathPrefix
            value: /
      backendRefs:
        - name: web
          port: 80
```

### 18. What are liveness, readiness and startup probes?

- **Readiness**: if it fails, the Pod is removed from Service endpoints. The container is not restarted.
- **Liveness**: if it fails, the kubelet restarts the container. Use it only to detect unrecoverable states such as deadlocks.
- **Startup**: runs first and disables the other probes until it succeeds. If it never succeeds, the container is restarted. Use it for slow-starting apps instead of a large `initialDelaySeconds`.

Probes can be `httpGet`, `tcpSocket`, `exec` or `grpc`.

```yaml
containers:
  - name: api
    image: my-api:1.0.0
    startupProbe:
      httpGet: { path: /healthz, port: 8080 }
      periodSeconds: 5
      failureThreshold: 30
    readinessProbe:
      httpGet: { path: /ready, port: 8080 }
      periodSeconds: 5
    livenessProbe:
      httpGet: { path: /healthz, port: 8080 }
      periodSeconds: 10
```

Do not make a liveness probe depend on downstream services such as the database. A database outage would then restart every Pod. Dependency state belongs in readiness, used carefully. Spring Boot Actuator exposes `/actuator/health/liveness` and `/actuator/health/readiness` for these probes. Kubernetes ignores the Dockerfile `HEALTHCHECK`.

### 19. What are resource requests and limits, and what are QoS classes?

The scheduler places Pods using **requests**. **Limits** are enforced at runtime. Exceeding the CPU limit throttles the container. Exceeding the memory limit gets it OOM-killed.

```yaml
resources:
  requests:
    cpu: 250m
    memory: 256Mi
  limits:
    memory: 512Mi
```

QoS classes decide eviction order under node pressure:

- **Guaranteed**: every container has requests equal to limits for CPU and memory.
- **Burstable**: at least one request or limit set, but not Guaranteed.
- **BestEffort**: nothing set. Evicted first.

Many teams set memory limits but omit CPU limits to avoid throttling. This is a trade-off, not a rule. Use `LimitRange` and `ResourceQuota` to set defaults and caps per namespace.

### 20. How do rolling updates and rollbacks work?

A Deployment replaces Pods gradually by creating a new ReplicaSet and scaling the old one down. `maxSurge` and `maxUnavailable` (both default to 25%) control the pace. Rollout progress depends on readiness probes.

```yaml
spec:
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1
      maxUnavailable: 0
```

```bash
kubectl set image deployment/web web=nginx:1.28.1
kubectl rollout status deployment/web
kubectl rollout history deployment/web
kubectl rollout undo deployment/web
```

The other strategy, `Recreate`, stops all old Pods first and causes downtime. Blue/green and canary releases need extra tooling (Gateway API weights, Argo Rollouts, a service mesh). See [deployment strategies](../microservices/README.md#36-what-deployment-strategies-are-used-rolling-blue-green-canary) for how rolling, blue-green, and canary compare.

### 21. When do you use StatefulSet, DaemonSet, Job and CronJob?

| Resource | Use for |
|----------|---------|
| StatefulSet | Stateful apps needing stable Pod names (`db-0`), stable storage per replica and ordered rollout. Needs a headless Service. |
| DaemonSet | One Pod per node (log agents, CNI, node monitoring) |
| Job | Run-to-completion tasks with retries (`backoffLimit`) |
| CronJob | Jobs on a schedule |

```yaml
apiVersion: batch/v1
kind: CronJob
metadata:
  name: nightly-report
spec:
  schedule: "0 2 * * *"
  concurrencyPolicy: Forbid
  jobTemplate:
    spec:
      backoffLimit: 2
      template:
        spec:
          restartPolicy: OnFailure
          containers:
            - name: report
              image: my-report:1.0.0
```

### 22. How does persistent storage work in Kubernetes?

A **PersistentVolume** (PV) is a piece of storage. A **PersistentVolumeClaim** (PVC) is a request for storage by a Pod. A **StorageClass** provisions PVs dynamically through a CSI driver. Access modes include `ReadWriteOnce`, `ReadOnlyMany`, `ReadWriteMany` and `ReadWriteOncePod`. The reclaim policy (`Delete` or `Retain`) decides what happens to the volume after the PVC is deleted.

```yaml
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: data
spec:
  accessModes: ["ReadWriteOnce"]
  storageClassName: standard
  resources:
    requests:
      storage: 10Gi
```

A StatefulSet uses `volumeClaimTemplates` to create one PVC per replica.

### 23. What are namespaces and how does RBAC work?

Namespaces divide a cluster into scopes for names, quotas and access control. RBAC grants permissions through `Role` (namespaced) or `ClusterRole` (cluster-wide) objects. A `RoleBinding` or `ClusterRoleBinding` attaches them to users, groups or ServiceAccounts. Permissions are additive, and there are no deny rules.

```yaml
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  name: pod-reader
  namespace: dev
rules:
  - apiGroups: [""]
    resources: ["pods", "pods/log"]
    verbs: ["get", "list", "watch"]
---
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata:
  name: read-pods
  namespace: dev
subjects:
  - kind: ServiceAccount
    name: ci
    namespace: dev
roleRef:
  kind: Role
  name: pod-reader
  apiGroup: rbac.authorization.k8s.io
```

```bash
kubectl auth can-i list pods --as=system:serviceaccount:dev:ci -n dev
```

Grant least privilege, and avoid binding `cluster-admin` to workloads.

### 24. How do HPA and VPA work?

The **HorizontalPodAutoscaler** changes the replica count based on metrics. It needs metrics-server for CPU and memory, or an adapter such as KEDA for custom and external metrics. Use `autoscaling/v2`.

```yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: web
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: web
  minReplicas: 3
  maxReplicas: 20
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 70
```

CPU utilization is measured against the Pod's CPU **request**, so requests must be set. The **VerticalPodAutoscaler** adjusts requests and limits. It is a separate add-on, not built in. Do not let HPA and VPA act on the same metric for the same workload. The **Cluster Autoscaler** (or Karpenter) adds and removes nodes when Pods are unschedulable or nodes are underused.

---

## Advanced

### 25. How do you control Pod scheduling?

- `nodeSelector` and node affinity: choose nodes by label.
- Pod affinity and anti-affinity: co-locate or separate Pods.
- **Taints and tolerations**: a taint repels Pods from a node unless they tolerate it.
- **Topology spread constraints**: spread Pods evenly across zones or nodes.

```yaml
spec:
  topologySpreadConstraints:
    - maxSkew: 1
      topologyKey: topology.kubernetes.io/zone
      whenUnsatisfiable: DoNotSchedule
      labelSelector:
        matchLabels:
          app: web
  tolerations:
    - key: dedicated
      operator: Equal
      value: gpu
      effect: NoSchedule
```

`priorityClassName` lets important Pods preempt less important ones.

### 26. What is a NetworkPolicy?

By default, all Pods can talk to all Pods. A NetworkPolicy restricts ingress and egress traffic for selected Pods. It is enforced only if the CNI plugin supports it (Calico and Cilium do; the plain Flannel setup does not). A Pod selected by any policy is denied everything not explicitly allowed for that direction.

```yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: db-allow-api
  namespace: prod
spec:
  podSelector:
    matchLabels:
      app: db
  policyTypes: ["Ingress"]
  ingress:
    - from:
        - podSelector:
            matchLabels:
              app: api
      ports:
        - protocol: TCP
          port: 5432
```

A common baseline is a default-deny policy per namespace (empty `podSelector`), followed by explicit allows.

### 27. How do you enforce Pod security now that PodSecurityPolicy is gone?

PodSecurityPolicy was deprecated in 1.21 and removed in 1.25. Its replacement is the built-in **Pod Security Admission**, which applies three Pod Security Standards (`privileged`, `baseline`, `restricted`) per namespace through labels, in `enforce`, `audit` or `warn` modes.

```bash
kubectl label namespace prod \
  pod-security.kubernetes.io/enforce=restricted \
  pod-security.kubernetes.io/warn=restricted
```

For custom rules, use `ValidatingAdmissionPolicy` (CEL, built into the API server) or a policy engine such as Kyverno or OPA Gatekeeper.

### 28. What is Helm and how does it differ from Kustomize?

Helm is a package manager for Kubernetes. A **chart** is a set of Go-templated manifests plus default `values.yaml`. A **release** is an installed chart instance with a revision history. Helm 3 removed Tiller, and Helm 4 was released in November 2025 (it adds server-side apply support, among other changes). Existing charts remain compatible. Kustomize (built into `kubectl -k`) has no templating. It patches plain YAML bases with overlays.

```bash
helm install web ./chart -f values-prod.yaml -n prod --create-namespace
helm upgrade --install web ./chart -f values-prod.yaml -n prod --atomic
helm rollback web 1 -n prod
helm template web ./chart -f values-prod.yaml   # render without installing
```

```yaml
# chart/templates/deployment.yaml (fragment)
spec:
  replicas: {{ .Values.replicaCount }}
  template:
    spec:
      containers:
        - name: web
          image: "{{ .Values.image.repository }}:{{ .Values.image.tag }}"
```

### 29. How do you manage Secrets securely in production?

Base64 is encoding, not protection. Combine these measures:

- Enable **encryption at rest** for Secrets in etcd (`EncryptionConfiguration`, ideally with a KMS provider).
- Restrict `get`/`list` on Secrets through RBAC. Anyone who can create a Pod in a namespace can read its Secrets.
- Keep secrets out of Git. Use an external store (Vault, AWS Secrets Manager, and so on) with External Secrets Operator or the Secrets Store CSI Driver, or encrypt in Git with Sealed Secrets or SOPS.
- Prefer mounted files over environment variables, which leak into logs and crash dumps more easily.

### 30. How do you troubleshoot a failing Pod?

```bash
kubectl get pods -o wide
kubectl describe pod <pod>          # events: scheduling, image pull, probe failures
kubectl logs <pod> -c <container> --previous   # logs of the last crashed container
kubectl get events --sort-by=.lastTimestamp
kubectl exec -it <pod> -- sh
kubectl debug -it <pod> --image=busybox --target=<container>   # ephemeral debug container
```

| Status | Typical causes |
|--------|----------------|
| `Pending` | Insufficient resources, unbound PVC, taints, node selectors |
| `ImagePullBackOff` | Wrong image or tag, missing `imagePullSecrets`, registry unreachable |
| `CrashLoopBackOff` | App exits on start, bad config, failing liveness probe |
| `OOMKilled` (last state) | Memory limit too low or a leak |
| Running but not Ready | Failing readiness probe, wrong port |
| Service has no endpoints | Selector does not match Pod labels, Pods not Ready |

### 31. How do you achieve zero-downtime deployments and graceful shutdown?

- Set a readiness probe so traffic goes only to ready Pods, and use `maxUnavailable: 0` in the rolling update.
- On termination, the Pod is removed from endpoints and receives `SIGTERM` at about the same time. Kube-proxy and load balancers may lag, so add a short `preStop` sleep and handle `SIGTERM` by finishing in-flight requests.
- Set `terminationGracePeriodSeconds` longer than your drain time (default 30 s).
- Add a **PodDisruptionBudget** to limit voluntary disruptions such as node drains.

```yaml
apiVersion: policy/v1
kind: PodDisruptionBudget
metadata:
  name: web
spec:
  minAvailable: 2
  selector:
    matchLabels:
      app: web
```

```yaml
lifecycle:
  preStop:
    sleep:
      seconds: 5
```

The `sleep` preStop handler is available in recent Kubernetes versions. On older clusters, use `exec: { command: ["sleep", "5"] }`.

### 32. What are CRDs and Operators?

A **CustomResourceDefinition** adds a new resource type to the API. An **Operator** is a controller that watches those custom resources and reconciles real-world state, encoding operational knowledge such as backups and failover for a database. Examples include the Prometheus Operator and database operators such as CloudNativePG.

```yaml
apiVersion: postgresql.cnpg.io/v1
kind: Cluster
metadata:
  name: app-db
spec:
  instances: 3
  storage:
    size: 20Gi
```

Controllers are usually written with kubebuilder or Operator SDK (Go) and the controller-runtime library.

### 33. What are sidecar containers and init containers?

**Init containers** run to completion, in order, before the app containers start. Use them for migrations, waiting on dependencies or fetching config. **Sidecars** run alongside the app in the same Pod, sharing its network and lifecycle, and add capabilities without changing application code or language. Typical uses are a service mesh proxy (Envoy), log or metric shippers, secret or config refreshers, and TLS termination. Native sidecars are init containers with `restartPolicy: Always`. They start before the app, run for the Pod's lifetime and stop after it. The feature was introduced in Kubernetes 1.29 and reached GA in 1.33. It fixes startup and shutdown ordering and lets Jobs finish when a sidecar is present.

Costs: extra CPU and memory per Pod and added latency per hop. Istio ambient mode and eBPF-based approaches reduce this overhead (see [service mesh](../microservices/README.md#23-what-is-a-service-mesh) and the [sidecar pattern](../microservices/README.md#38-what-is-the-sidecar-pattern)).

```yaml
spec:
  initContainers:
    - name: log-shipper
      image: fluent/fluent-bit:4.0
      restartPolicy: Always      # makes this a native sidecar
  containers:
    - name: app
      image: my-app:1.0.0
```
