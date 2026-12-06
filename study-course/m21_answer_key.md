# Module M21: answer key and explanations

**Status:** Reviewed 2026-12-05 (Claude (delegated review for Virendra)): 58 items APPROVED, 0 RETIRED (none), 0 kept DRAFT_FOR_REVIEW. All items stay inactive (active=false). Do not open this file until you have answered the whole set.

**Version:** m21 v1 (5 Dec 2026).

**How to read it.** Each entry gives the keyed answer for the 5-option form and for the 4-option form (`options_4` in the question file), the explanation with source IDs, why each wrong option is wrong, and the lesson to revisit. Source IDs resolve in the source register.

**After checking:** tag each miss with one error tag (CONCEPT_GAP, CONFUSION_BETWEEN_SIMILAR_TERMS, MISREAD_QUESTION, CALCULATION_SLIP, TIME_PRESSURE_GUESS, OVERTHINKING_CHANGED_CORRECT, OUT_OF_SYLLABUS_UNKNOWN) and re-read the named lesson before re-trying.

## PS-M21-U1: Unit 1: Cloud-computing characteristics; public, private and hybrid cloud; IaaS, PaaS and SaaS

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-13310 | S4.C.1.01 | D | D | D1 / L1 |
| 2 | IT-13311 | S4.C.1.03 | E | A | D1 / L1 |
| 3 | IT-13312 | S4.C.1.05 | A | C | D1 / L1 |
| 4 | IT-13313 | S4.C.1.02 | E | A | D1 / L2 |
| 5 | IT-13314 | S4.C.1.02 | A | A | D2 / L2 |
| 6 | IT-13315 | S4.C.1.03 | A | A | D2 / L2 |
| 7 | IT-13316 | S4.C.1.01 | A | D | D2 / L2 |
| 8 | IT-13317 | S4.C.1.01 | C | D | D2 / L2 |
| 9 | IT-13318 | S4.C.1.03 | B | B | D2 / L2 |
| 10 | IT-13319 | S4.C.1.05 | E | C | D2 / L2 |
| 11 | IT-13320 | S4.C.1.02 | B | C | D3 / L3 |
| 12 | IT-13321 | S4.C.1.02 | B | B | D4 / L5 |

### 1. IT-13310 · S4.C.1.01 · conceptual · D1 / L1 · FOUNDATION

**Question.** Which of these is one of the five essential characteristics of cloud computing in the NIST definition?

- A. Fixed annual pricing
- B. Single-tenant hardware
- C. Guaranteed zero downtime
- D. Resource pooling
- E. Provisioning by provider staff

**Answer: D** (4-option form: D). Resource pooling

**Explanation.** NIST lists on-demand self-service, broad network access, resource pooling, rapid elasticity and measured service (SRC-022; Lesson 1.1).

**Why the other options are wrong:**
- A: Measured service implies paying for use, not fixed pricing.
- B: Resource pooling is multi-tenant.
- C: No characteristic promises zero downtime.
- E: Self-service means no human interaction with the provider.

**Sources:** SRC-022. **Revisit:** m21_learning_notes.md Lesson 1.1.

### 2. IT-13311 · S4.C.1.03 · conceptual · D1 / L1 · FOUNDATION

**Question.** In which service model does the customer manage the guest operating system?

- A. All three equally
- B. SaaS
- C. None of the service models
- D. PaaS
- E. IaaS

**Answer: E** (4-option form: A). IaaS

**Explanation.** In IaaS the consumer controls operating systems, storage and deployed applications (SRC-022); AWS notes EC2 customers manage the guest OS (SRC-637; Lesson 1.3).

**Why the other options are wrong:**
- A: Responsibility differs by model.
- B: In SaaS the provider manages everything but data and settings.
- C: IaaS customers do manage the OS.
- D: In PaaS the provider manages the OS.

**Sources:** SRC-022, SRC-637. **Revisit:** m21_learning_notes.md Lesson 1.3.

### 3. IT-13312 · S4.C.1.05 · conceptual · D1 / L1 · FOUNDATION

**Question.** Under RBI's 2023 directions on outsourcing of IT services, who remains ultimately responsible for an outsourced IT activity?

- A. The bank's Board and senior management
- B. The RBI as the supervising regulator
- C. The cloud service provider alone
- D. The bank's external statutory auditors
- E. The software vendor that built the system

**Answer: A** (4-option form: C). The bank's Board and senior management

**Explanation.** Outsourcing does not reduce the regulated entity's obligations; its Board and senior management are ultimately responsible (SRC-670; Lesson 1.4).

**Why the other options are wrong:**
- B: RBI supervises; it does not take responsibility.
- C: Responsibility is not transferred to the provider.
- D: Auditors review; they are not accountable for the activity.
- E: Vendors are service providers.

**Sources:** SRC-670. **Revisit:** m21_learning_notes.md Lesson 1.4.

### 4. IT-13313 · S4.C.1.02 · conceptual · D1 / L2 · FOUNDATION

**Question.** Cloud infrastructure provisioned for the exclusive use of a single organisation is which deployment model?

- A. Public cloud
- B. Multi-tenant public cloud
- C. Hybrid cloud
- D. Community cloud
- E. Private cloud

**Answer: E** (4-option form: A). Private cloud

**Explanation.** NIST: a private cloud is provisioned for exclusive use by a single organisation; it may be on or off premises (SRC-022; Lesson 1.2).

**Why the other options are wrong:**
- A: Public cloud is for open use by the general public.
- B: Multi-tenant public is shared by many customers.
- C: Hybrid combines two or more distinct infrastructures.
- D: Community cloud serves several organisations with shared concerns.

**Sources:** SRC-022. **Revisit:** m21_learning_notes.md Lesson 1.2.

### 5. IT-13314 · S4.C.1.02 · conceptual · D2 / L2 · FOUNDATION

**Question.** Which statement about a private cloud is correct?

- A. It can be hosted off premises by a third party
- B. It must combine two distinct infrastructures
- C. It must be located inside the bank's own building
- D. It is open for use by the general public
- E. It is shared by organisations with common concerns

**Answer: A** (4-option form: A). It can be hosted off premises by a third party

**Explanation.** A private cloud may be owned, managed and operated by the organisation, a third party or both, and may exist on or off premises (SRC-022; Lesson 1.2).

**Why the other options are wrong:**
- B: That is hybrid cloud.
- C: Exclusivity, not location, defines it.
- D: That is public cloud.
- E: That is community cloud.

**Sources:** SRC-022. **Revisit:** m21_learning_notes.md Lesson 1.2.

### 6. IT-13315 · S4.C.1.03 · conceptual · D2 / L2 · FOUNDATION

**Question.** Under the shared-responsibility model, what remains the customer's responsibility even for a SaaS application?

- A. Its own data, user access and settings
- B. Maintaining the provider's network hardware
- C. Physical security of the provider's data centres
- D. Patching the provider's operating systems and servers
- E. Writing the application's source code

**Answer: A** (4-option form: A). Its own data, user access and settings

**Explanation.** Customers always manage their data, classification and access permissions; providers secure the underlying infrastructure (SRC-637, provider example; SRC-022; Lesson 1.3).

**Why the other options are wrong:**
- B: Network hardware is the provider's.
- C: Physical security is the provider's.
- D: SaaS providers patch their own systems.
- E: In SaaS the provider writes the application.

**Sources:** SRC-637, SRC-022. **Revisit:** m21_learning_notes.md Lesson 1.3.

### 7. IT-13316 · S4.C.1.01 · application · D2 / L2 · FOUNDATION

**Question.** A bank rents extra servers for a few hours on salary day and releases them afterwards, paying only for those hours of extra capacity. Which characteristic does this mainly show?

- A. Rapid elasticity
- B. Resource pooling
- C. Broad network access
- D. On-demand self-service
- E. Location independence

**Answer: A** (4-option form: D). Rapid elasticity

**Explanation.** Rapid elasticity: capabilities can be provisioned and released to scale outward and inward with demand (SRC-022; Lesson 1.1).

**Why the other options are wrong:**
- B: Pooling is about many tenants sharing resources.
- C: Network access is about reaching services from many clients.
- D: Self-service is about provisioning without human interaction; the scaling with demand is elasticity.
- E: Location independence is part of resource pooling.

**Sources:** SRC-022. **Revisit:** m21_learning_notes.md Lesson 1.1.

### 8. IT-13317 · S4.C.1.01 · application · D2 / L2 · FOUNDATION

**Question.** A data scientist starts a GPU server from a web console within minutes, without raising any request with the provider. Which characteristic is this?

- A. Rapid elasticity
- B. Resource pooling
- C. On-demand self-service
- D. Measured service
- E. Broad network access

**Answer: C** (4-option form: D). On-demand self-service

**Explanation.** On-demand self-service: a consumer provisions capabilities automatically without human interaction with the provider (SRC-022; Lesson 1.1).

**Why the other options are wrong:**
- A: Elasticity concerns scaling with demand, not self-provisioning.
- B: Pooling concerns sharing among tenants.
- D: Metering is about billing and usage reports.
- E: Network access concerns the clients used to reach the service.

**Sources:** SRC-022. **Revisit:** m21_learning_notes.md Lesson 1.1.

### 9. IT-13318 · S4.C.1.03 · application · D2 / L2 · FOUNDATION

**Question.** A team deploys its own Python application to a managed platform; the provider patches servers and the OS, and the team controls only the app and its settings. Which model is this?

- A. On-premises hosting
- B. PaaS
- C. SaaS
- D. Community cloud
- E. IaaS

**Answer: B** (4-option form: B). PaaS

**Explanation.** PaaS: the consumer deploys its own applications on the provider's platform without managing servers or OS (SRC-022; Lesson 1.3).

**Why the other options are wrong:**
- A: On-premises means the team runs everything.
- C: In SaaS the team would use the provider's application.
- D: Community is a deployment model.
- E: In IaaS the team would patch the OS.

**Sources:** SRC-022. **Revisit:** m21_learning_notes.md Lesson 1.3.

### 10. IT-13319 · S4.C.1.05 · application · D2 / L2 · FOUNDATION

**Question.** A payment system provider's cloud setup replicates full payment transaction data to a disaster-recovery region outside India. What is the main regulatory concern?

- A. Replication is banned for every kind of bank data
- B. DR copies must always be kept on tape media
- C. Only SaaS providers may hold payment data
- D. DR regions must be more than 1,000 km apart
- E. Payment-system data must be stored only in India

**Answer: E** (4-option form: C). Payment-system data must be stored only in India

**Explanation.** RBI requires the entire payment-system data to be stored only in India (SRC-120); the 2023 directions also require storage in India as applicable (SRC-670; Lesson 1.4).

**Why the other options are wrong:**
- A: Replication within India is allowed and common.
- B: No such media rule is involved.
- C: There is no such restriction.
- D: No such distance rule is cited.

**Sources:** SRC-120, SRC-670. **Revisit:** m21_learning_notes.md Lesson 1.4.

### 11. IT-13320 · S4.C.1.02 · application · D3 / L3 · STANDARD

**Question.** A bank runs core banking on its private cloud and, at month-end, moves risk analytics jobs to a public cloud using tools that let workloads move between the two. Which deployment model is this?

- A. Public cloud only
- B. Hybrid cloud
- C. Community cloud
- D. Private cloud only
- E. Multi-tenant SaaS

**Answer: B** (4-option form: C). Hybrid cloud

**Explanation.** Hybrid cloud composes distinct infrastructures bound together with data and application portability, e.g. cloud bursting (SRC-022; Lesson 1.2).

**Why the other options are wrong:**
- A: Core banking stays private.
- C: Community cloud serves several organisations.
- D: Analytics bursts to public.
- E: SaaS is a service model, not a deployment model.

**Sources:** SRC-022. **Revisit:** m21_learning_notes.md Lesson 1.2.

### 12. IT-13321 · S4.C.1.02 · scenario · D4 / L5 · CHALLENGING

**Question.** A bank needs tight control of core and payment data, a few days of hundreds of GPUs each month for training on anonymised data, and an email suite. Which overall approach is best justified?

- A. All workloads on private cloud, buying GPUs for the monthly peak
- B. Hybrid: core private, GPU bursts on a public India region, SaaS for email
- C. Keep everything on premises and avoid all cloud services entirely
- D. Community cloud for everything, shared with other lenders and fintechs
- E. All workloads on public cloud, since it is always the cheapest option overall

**Answer: B** (4-option form: B). Hybrid: core private, GPU bursts on a public India region, SaaS for email

**Explanation.** Private suits workloads needing tight control; public suits short elastic bursts; SaaS suits commodity applications. Combining them bound together is hybrid (SRC-022; Lesson 1.2 worked example).

**Why the other options are wrong:**
- A: Buying GPUs for a few days a month wastes capacity.
- C: This forgoes elasticity and managed services.
- D: Community cloud does not fit core data or the email need.
- E: Public-only needs strong extra controls for core data and is not always cheapest.

**Sources:** SRC-022. **Revisit:** m21_learning_notes.md Lesson 1.2.

## PS-M21-U2: Unit 2: Virtual machines, containers and Kubernetes basics

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-13322 | S4.C.2.01 | C | B | D1 / L1 |
| 2 | IT-13323 | S4.C.2.02 | D | A | D1 / L1 |
| 3 | IT-13324 | S4.C.2.01 | B | C | D2 / L2 |
| 4 | IT-13325 | S4.C.2.01 | B | D | D2 / L2 |
| 5 | IT-13326 | S4.C.2.02 | E | B | D2 / L2 |
| 6 | IT-13327 | S4.C.2.02 | E | A | D2 / L2 |
| 7 | IT-13328 | S4.C.2.04 | B | D | D2 / L2 |
| 8 | IT-13329 | S4.C.2.05 | C | C | D2 / L2 |
| 9 | IT-13330 | S4.C.2.06 | B | B | D2 / L2 |
| 10 | IT-13331 | S4.C.2.06 | D | A | D2 / L2 |
| 11 | IT-13332 | S4.C.2.04 | A | C | D2 / L2 |
| 12 | IT-13333 | S4.C.2.04 | E | D | D2 / L2 |
| 13 | IT-13334 | S4.C.2.03 | E | D | D3 / L3 |
| 14 | IT-13335 | S4.C.2.04 | A | B | D3 / L3 |
| 15 | IT-13336 | S4.C.2.05 | E | B | D3 / L3 |
| 16 | IT-13337 | S4.C.2.02 | D | A | D3 / L3 |
| 17 | IT-13338 | S4.C.2.03 | B | B | D4 / L5 |

### 1. IT-13322 · S4.C.2.01 · conceptual · D1 / L1 · FOUNDATION

**Question.** What is the software layer that creates virtual machines and shares physical resources among them?

- A. Compiler
- B. Load balancer
- C. Hypervisor
- D. Container runtime
- E. Image registry

**Answer: C** (4-option form: B). Hypervisor

**Explanation.** A hypervisor (virtual machine monitor) pools computing resources and allocates them to VMs (SRC-646; Lesson 2.1).

**Why the other options are wrong:**
- A: A compiler translates code.
- B: A load balancer distributes requests.
- D: A container runtime runs containers on a shared kernel.
- E: A registry stores images.

**Sources:** SRC-646. **Revisit:** m21_learning_notes.md Lesson 2.1.

### 2. IT-13323 · S4.C.2.02 · conceptual · D1 / L1 · FOUNDATION

**Question.** What do containers on the same host share?

- A. A separate guest OS for each one
- B. One process ID for all of them
- C. A single filesystem with no separation
- D. The host operating system kernel
- E. The same hostname and network interface

**Answer: D** (4-option form: A). The host operating system kernel

**Explanation.** Every container on a machine shares that machine's kernel, while seeing its own files, processes, network interfaces and hostname (SRC-647; Lesson 2.2).

**Why the other options are wrong:**
- A: A guest OS per instance describes VMs.
- B: Each container has its own process view.
- C: Each sees only its own files.
- E: Each has its own hostname and network interfaces.

**Sources:** SRC-647. **Revisit:** m21_learning_notes.md Lesson 2.2.

### 3. IT-13324 · S4.C.2.01 · conceptual · D2 / L2 · FOUNDATION

**Question.** How does virtualisation differ from dual-booting two operating systems on one PC?

- A. There is no practical difference between them
- B. Virtualisation runs both OSs at the same time
- C. Dual boot runs both OSs at the same time
- D. Virtualisation needs two separate physical disks
- E. Dual boot isolates each OS more cheaply in a cloud

**Answer: B** (4-option form: C). Virtualisation runs both OSs at the same time

**Explanation.** With virtualisation each VM runs its own OS simultaneously on one host; dual boot runs one OS at a time after a restart (SRC-646; Lesson 2.1).

**Why the other options are wrong:**
- A: Simultaneity is the key difference.
- C: Dual boot runs only one at a time.
- D: VMs use virtual disks.
- E: Dual boot is not a cloud technique.

**Sources:** SRC-646. **Revisit:** m21_learning_notes.md Lesson 2.1.

### 4. IT-13325 · S4.C.2.01 · conceptual · D2 / L2 · FOUNDATION

**Question.** What is a VM image?

- A. The hypervisor's own installation file set
- B. A saved template used to create identical VMs
- C. A container layer that adds metadata only
- D. A list of the physical servers in a cluster and their IP addresses
- E. A screenshot of a running virtual machine

**Answer: B** (4-option form: D). A saved template used to create identical VMs

**Explanation.** A VM image captures the OS, software and configuration so new identical VMs can be created quickly (Lesson 2.1; VMs contain their own OS, SRC-646).

**Why the other options are wrong:**
- A: The hypervisor is separate from guest images.
- C: Container layers belong to container images.
- D: That is an inventory.
- E: It is a disk template, not a picture.

**Sources:** SRC-646. **Revisit:** m21_learning_notes.md Lesson 2.1.

### 5. IT-13326 · S4.C.2.02 · conceptual · D2 / L2 · FOUNDATION

**Question.** What is the relationship between a container image and a container?

- A. An image runs only inside a virtual machine
- B. A container stores many images for sharing
- C. An image is a running instance of a container
- D. They are two names for the same object
- E. A container is a running instance of an image

**Answer: E** (4-option form: B). A container is a running instance of an image

**Explanation.** An image is an immutable stack of layers; a container is a process started from it; many containers can run from one image (SRC-648, SRC-647; Lesson 2.2).

**Why the other options are wrong:**
- A: Images do not need VMs.
- B: Storing and sharing images is a registry's job.
- C: This reverses them.
- D: They differ: stored package vs running process.

**Sources:** SRC-648, SRC-647. **Revisit:** m21_learning_notes.md Lesson 2.2.

### 6. IT-13327 · S4.C.2.02 · conceptual · D2 / L2 · FOUNDATION

**Question.** Where are container images stored and shared so that servers can pull them?

- A. A load balancer pool
- B. A hypervisor console
- C. A Kubernetes namespace
- D. A traceability matrix
- E. An image registry

**Answer: E** (4-option form: A). An image registry

**Explanation.** An image registry is a central location for storing and sharing container images; Docker Hub is the default public one (SRC-649; Lesson 2.2).

**Why the other options are wrong:**
- A: Load balancers route traffic.
- B: Hypervisors manage VMs.
- C: A namespace partitions a cluster.
- D: An RTM maps requirements to tests.

**Sources:** SRC-649. **Revisit:** m21_learning_notes.md Lesson 2.2.

### 7. IT-13328 · S4.C.2.04 · conceptual · D2 / L2 · FOUNDATION

**Question.** Which Kubernetes object ensures that a specified number of identical Pod replicas is running at all times?

- A. Ingress
- B. ReplicaSet
- C. Namespace
- D. ConfigMap
- E. Service

**Answer: B** (4-option form: D). ReplicaSet

**Explanation.** A ReplicaSet ensures a specified number of Pod replicas are running; Deployments manage ReplicaSets (SRC-652; Lesson 2.4).

**Why the other options are wrong:**
- A: Ingress routes HTTP traffic.
- C: A namespace partitions a cluster.
- D: A ConfigMap holds configuration.
- E: A Service exposes Pods.

**Sources:** SRC-652. **Revisit:** m21_learning_notes.md Lesson 2.4.

### 8. IT-13329 · S4.C.2.05 · conceptual · D2 / L2 · FOUNDATION

**Question.** What does a HorizontalPodAutoscaler do when load rises?

- A. Moves Pods to a larger single node
- B. Gives existing Pods more memory
- C. Adds more Pods to the workload
- D. Restarts the whole cluster
- E. Rebuilds the container image

**Answer: C** (4-option form: C). Adds more Pods to the workload

**Explanation.** Horizontal scaling responds to load by deploying more Pods; giving running Pods more CPU or memory is vertical scaling (SRC-654; Lesson 2.5).

**Why the other options are wrong:**
- A: That is not what HPA does.
- B: That is vertical scaling.
- D: No cluster restart is involved.
- E: Images are unchanged.

**Sources:** SRC-654. **Revisit:** m21_learning_notes.md Lesson 2.5.

### 9. IT-13330 · S4.C.2.06 · conceptual · D2 / L2 · FOUNDATION

**Question.** Oracle VirtualBox running on a developer's Windows laptop is an example of which kind of hypervisor?

- A. A container runtime
- B. Type 2 (hosted)
- C. A cloud load balancer
- D. A paravirtualised kernel
- E. Type 1 (bare-metal)

**Answer: B** (4-option form: B). Type 2 (hosted)

**Explanation.** Type 2 hypervisors run on a conventional OS as an application; VMware Workstation and VirtualBox are examples (SRC-646; Lesson 2.6).

**Why the other options are wrong:**
- A: Container runtimes do not run guest OSs.
- C: Load balancers route traffic.
- D: Paravirtualisation is a guest-modification technique.
- E: Type 1 runs directly on hardware.

**Sources:** SRC-646. **Revisit:** m21_learning_notes.md Lesson 2.6.

### 10. IT-13331 · S4.C.2.06 · conceptual · D2 / L2 · FOUNDATION

**Question.** What characterises paravirtualisation?

- A. Applications must be recompiled to run in the VM
- B. The hypervisor runs on top of a desktop OS
- C. The guest OS runs unmodified and unaware of virtualisation
- D. The guest OS is modified to cooperate with the hypervisor
- E. Containers replace the guest OS entirely

**Answer: D** (4-option form: A). The guest OS is modified to cooperate with the hypervisor

**Explanation.** Paravirtualisation presents an abstraction similar but not identical to hardware and requires guest OS modifications (application binaries unchanged), for better performance (SRC-673; Lesson 2.6).

**Why the other options are wrong:**
- A: Xen kept application binaries unchanged.
- B: That is a Type 2 hypervisor.
- C: That is full virtualisation.
- E: Containers are a different technology.

**Sources:** SRC-673. **Revisit:** m21_learning_notes.md Lesson 2.6.

### 11. IT-13332 · S4.C.2.04 · application · D2 / L2 · FOUNDATION

**Question.** A team packages a fraud-scoring API and a log-shipping sidecar so that they always run together on the same machine and share its network. Which Kubernetes object holds them?

- A. Pod
- B. Node
- C. Namespace
- D. Cluster
- E. Deployment

**Answer: A** (4-option form: C). Pod

**Explanation.** A Pod is the smallest deployable unit; it holds one or more containers that run together and share network and storage, so an API plus its sidecar go in one Pod (SRC-080; Lesson 2.4 table).

**Why the other options are wrong:**
- B: A node is a worker machine running Pods.
- C: A namespace partitions a cluster.
- D: A cluster is the whole set of nodes and control plane.
- E: A Deployment manages Pods through ReplicaSets.

**Sources:** SRC-080. **Revisit:** m21_learning_notes.md Lesson 2.4.

### 12. IT-13333 · S4.C.2.04 · application · D2 / L2 · FOUNDATION

**Question.** Pods of a scoring API are created and destroyed over time, so their IP addresses change. How should other services reach the API?

- A. Through a ConfigMap
- B. By opening a node's console
- C. By hard-coding current Pod IPs
- D. Through a ReplicaSet
- E. Through a Kubernetes Service

**Answer: E** (4-option form: D). Through a Kubernetes Service

**Explanation.** Pods are ephemeral; a Service exposes an application running as Pods so clients need not track individual Pods (SRC-653; Lesson 2.4).

**Why the other options are wrong:**
- A: ConfigMaps hold configuration.
- B: Consoles are not service endpoints.
- C: Pod IPs change.
- D: A ReplicaSet keeps Pods running; it does not expose them.

**Sources:** SRC-653. **Revisit:** m21_learning_notes.md Lesson 2.4.

### 13. IT-13334 · S4.C.2.03 · conceptual · D3 / L3 · STANDARD

**Question.** Why do containers usually start much faster than virtual machines?

- A. They are compiled into the host kernel
- B. They have stronger isolation than VMs
- C. They do not use any CPU or memory
- D. They run on dedicated physical hardware reserved for each container
- E. They start a process without booting a guest OS

**Answer: E** (4-option form: D). They start a process without booting a guest OS

**Explanation.** Containers share the host kernel, so there is no guest OS to boot; VMs boot a full OS each (SRC-647, SRC-650; Lesson 2.3).

**Why the other options are wrong:**
- A: They run as isolated processes, not kernel code.
- B: VMs have stronger isolation.
- C: They use CPU and memory, which can be capped.
- D: Containers share hosts.

**Sources:** SRC-647, SRC-650. **Revisit:** m21_learning_notes.md Lesson 2.3.

### 14. IT-13335 · S4.C.2.04 · application · D3 / L3 · STANDARD

**Question.** A team needs to give Pods a database password without baking it into the container image. Which Kubernetes object fits?

- A. A Secret
- B. An Ingress
- C. A Namespace
- D. A node label
- E. A ReplicaSet

**Answer: A** (4-option form: B). A Secret

**Explanation.** Kubernetes stores and manages sensitive information and lets you update secrets and configuration without rebuilding images (SRC-650; Lesson 2.4).

**Why the other options are wrong:**
- B: Ingress routes HTTP traffic.
- C: A namespace partitions resources.
- D: Labels classify nodes.
- E: A ReplicaSet keeps Pods running.

**Sources:** SRC-650. **Revisit:** m21_learning_notes.md Lesson 2.4.

### 15. IT-13336 · S4.C.2.05 · application · D3 / L3 · STANDARD

**Question.** One Pod of a payments service stops responding to its health check. What does Kubernetes self-healing do?

- A. Waits for an engineer to restart it manually
- B. Scales the whole Deployment down to zero
- C. Deletes the Service that points to the Pods
- D. Rolls back the whole cluster to last month's saved configuration state
- E. Kills and replaces it, sending no traffic until ready

**Answer: E** (4-option form: B). Kills and replaces it, sending no traffic until ready

**Explanation.** Kubernetes kills containers that fail health checks, replaces them and does not advertise them to clients until they are ready (SRC-650; Lesson 2.5).

**Why the other options are wrong:**
- A: Self-healing is automatic.
- B: Other Pods keep serving.
- C: The Service stays; only ready Pods receive traffic.
- D: Rollback applies to Deployment revisions, not the cluster.

**Sources:** SRC-650. **Revisit:** m21_learning_notes.md Lesson 2.5.

### 16. IT-13337 · S4.C.2.02 · scenario · D3 / L3 · STANDARD

**Question.** A Dockerfile copies all application code before running "pip install -r requirements.txt". Every small code change makes the build reinstall all libraries. Why?

- A. pip always ignores files that are copied in
- B. The registry deletes all old image layers after each push, so nothing is cached
- C. Containers cannot install Python libraries
- D. The code-copy layer changed, so every later layer is rebuilt
- E. Docker never caches layers between builds

**Answer: D** (4-option form: A). The code-copy layer changed, so every later layer is rebuilt

**Explanation.** Docker reuses a cached layer only when nothing it depends on has changed; a change in one step reruns that step and all later ones, so copy requirements and install first (SRC-648; Lesson 2.2).

**Why the other options are wrong:**
- A: pip installs from the copied file.
- B: Registry storage does not affect local cache.
- C: Containers install libraries routinely.
- E: Docker does cache layers.

**Sources:** SRC-648. **Revisit:** m21_learning_notes.md Lesson 2.2.

### 17. IT-13338 · S4.C.2.03 · scenario · D4 / L5 · CHALLENGING

**Question.** A bank must host a Windows-only treasury app, 30 Python microservices that scale with mobile traffic, and a third-party tool needing strict separation from other workloads. Which allocation is best justified?

- A. Containers for treasury and VMs for the 30 microservices
- B. VM for treasury, containers for microservices, dedicated VMs for the tool
- C. One large container hosting all three applications together
- D. Containers for all three, since containers are always more secure
- E. VMs for all three, since containers cannot be scaled automatically

**Answer: B** (4-option form: B). VM for treasury, containers for microservices, dedicated VMs for the tool

**Explanation.** Windows-only software needs a Windows kernel (VM); containers suit dense, fast-scaling services; a shared kernel is a weaker boundary, so strict separation favours VMs (SRC-647; Lesson 2.3).

**Why the other options are wrong:**
- A: This reverses the fit.
- C: Combining unrelated apps removes isolation.
- D: Containers are not more isolated than VMs.
- E: Containers scale well (for example with Kubernetes).

**Sources:** SRC-647. **Revisit:** m21_learning_notes.md Lesson 2.3.

## PS-M21-U3: Unit 3: Continuous Integration and Continuous Delivery/Deployment concepts

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-13339 | S4.C.3.01 | C | C | D1 / L1 |
| 2 | IT-13340 | S4.C.3.03 | E | A | D1 / L1 |
| 3 | IT-13341 | S4.C.3.02 | C | A | D2 / L2 |
| 4 | IT-13342 | S4.C.3.03 | D | C | D2 / L2 |
| 5 | IT-13343 | S4.C.3.04 | C | D | D2 / L2 |
| 6 | IT-13344 | S4.C.3.04 | A | A | D2 / L2 |
| 7 | IT-13345 | S4.C.3.01 | C | C | D2 / L2 |
| 8 | IT-13346 | S4.C.3.04 | C | B | D3 / L3 |
| 9 | IT-13347 | S4.C.3.02 | B | D | D4 / L4 |
| 10 | IT-13348 | S4.C.3.04 | D | D | D4 / L4 |

### 1. IT-13339 · S4.C.3.01 · conceptual · D1 / L1 · FOUNDATION

**Question.** What is continuous integration?

- A. Copying production data to test servers every night
- B. Releasing every change straight to customers without any human approval step
- C. Merging changes often, each verified by an automated build with tests
- D. Running a monthly integration phase before each release
- E. Replacing servers gradually with a new software version

**Answer: C** (4-option form: C). Merging changes often, each verified by an automated build with tests

**Explanation.** Each member merges into the shared codebase at least daily and each integration is verified by an automated build that includes tests (SRC-655; Lesson 3.1).

**Why the other options are wrong:**
- A: That is data refresh, not CI.
- B: That is continuous deployment.
- D: Infrequent integration is what CI avoids.
- E: That is a rolling deployment.

**Sources:** SRC-655. **Revisit:** m21_learning_notes.md Lesson 3.1.

### 2. IT-13340 · S4.C.3.03 · conceptual · D1 / L1 · FOUNDATION

**Question.** In GitHub Actions, what is a runner?

- A. A registry that stores built images
- B. An event that starts a workflow run
- C. A step that runs a shell script
- D. A YAML file in the repository that lists the pipeline stages and jobs
- E. A server that runs workflows when triggered

**Answer: E** (4-option form: A). A server that runs workflows when triggered

**Explanation.** GitHub Actions: "A runner is a server that runs your workflows when they're triggered" (SRC-658; Lesson 3.3).

**Why the other options are wrong:**
- A: Registries store images.
- B: That is an event.
- C: That is a step.
- D: That is a workflow file.

**Sources:** SRC-658. **Revisit:** m21_learning_notes.md Lesson 3.3.

### 3. IT-13341 · S4.C.3.02 · conceptual · D2 / L2 · FOUNDATION

**Question.** What distinguishes continuous delivery from continuous deployment?

- A. Delivery skips automated testing entirely
- B. Deployment applies only to mobile apps
- C. Delivery keeps a manual approval before production
- D. Deployment keeps a manual approval before production
- E. They are two names for the same practice

**Answer: C** (4-option form: A). Delivery keeps a manual approval before production

**Explanation.** In continuous delivery every change is ready to release with a manual approval step; in continuous deployment passing changes go to production automatically (SRC-081; Lesson 3.2).

**Why the other options are wrong:**
- A: Both rely on automated tests.
- B: Neither is limited to mobile apps.
- D: This reverses them.
- E: The approval gate differs.

**Sources:** SRC-081. **Revisit:** m21_learning_notes.md Lesson 3.2.

### 4. IT-13342 · S4.C.3.03 · conceptual · D2 / L2 · FOUNDATION

**Question.** Which order of CI/CD pipeline stages is most typical?

- A. Test, deploy to production, build, package, staging
- B. Staging, build, deploy to production, test, package
- C. Package, deploy to production, build, staging, test
- D. Build, test, package, deploy to staging, deploy to production
- E. Deploy to production, build, test, package, staging

**Answer: D** (4-option form: C). Build, test, package, deploy to staging, deploy to production

**Explanation.** Pipelines build, test, package an artefact, deploy to staging for further tests, then release to production; Jenkins stages such as Build, Test, Deploy follow this order (SRC-659; Lesson 3.3).

**Why the other options are wrong:**
- A: Testing needs a build first.
- B: Staging needs an artefact.
- C: Packaging needs a build.
- E: Production cannot come before building.

**Sources:** SRC-659. **Revisit:** m21_learning_notes.md Lesson 3.3.

### 5. IT-13343 · S4.C.3.04 · conceptual · D2 / L2 · FOUNDATION

**Question.** A team keeps two identical production environments and releases by switching the router from one to the other. What is this strategy?

- A. Big-bang integration
- B. Continuous integration
- C. Blue-green deployment
- D. Rolling update
- E. Canary release

**Answer: C** (4-option form: D). Blue-green deployment

**Explanation.** Blue-green uses two production environments as identical as possible and switches the router to the new one (SRC-656; Lesson 3.4).

**Why the other options are wrong:**
- A: Big bang is an integration-testing approach.
- B: CI is about merging and testing.
- D: Rolling replaces instances gradually in one environment.
- E: Canary sends a small subset first.

**Sources:** SRC-656. **Revisit:** m21_learning_notes.md Lesson 3.4.

### 6. IT-13344 · S4.C.3.04 · conceptual · D2 / L2 · FOUNDATION

**Question.** How does a Kubernetes rolling update replace an application version?

- A. Gradually scales up new Pods while scaling down old ones
- B. Copies the new image directly into running containers
- C. Stops all Pods first, then starts the new version
- D. Switches all traffic at once to a second environment
- E. Sends a random sample of users to a separate cluster

**Answer: A** (4-option form: A). Gradually scales up new Pods while scaling down old ones

**Explanation.** A new ReplicaSet is scaled up gradually while the old one is scaled down, replacing Pods at a controlled rate (SRC-652; Lesson 3.4).

**Why the other options are wrong:**
- B: Images are immutable; Pods are replaced.
- C: Stopping everything first causes downtime.
- D: That is blue-green.
- E: That is a canary.

**Sources:** SRC-652. **Revisit:** m21_learning_notes.md Lesson 3.4.

### 7. IT-13345 · S4.C.3.01 · application · D2 / L2 · FOUNDATION

**Question.** The mainline build fails after a merge at 11 am. Under CI practice, what should happen?

- A. Developers keep merging and fix it on Friday
- B. The failing tests are deleted to make it pass
- C. Fixing it becomes the team's top priority
- D. The build server is switched off until release
- E. Everyone moves work to long-lived branches

**Answer: C** (4-option form: C). Fixing it becomes the team's top priority

**Explanation.** Fowler: "Fix Broken Builds Immediately"; a broken mainline blocks everyone (SRC-655; Lesson 3.1).

**Why the other options are wrong:**
- A: Merging onto a broken build compounds failures.
- B: Deleting tests hides defects.
- D: Switching off removes feedback.
- E: Long-lived branches undermine CI.

**Sources:** SRC-655. **Revisit:** m21_learning_notes.md Lesson 3.1.

### 8. IT-13346 · S4.C.3.04 · application · D3 / L3 · STANDARD

**Question.** After a blue-green switch, errors spike in the new environment. What is the fastest rollback?

- A. Restore last night's database backup
- B. Wait for the canary metrics to settle
- C. Switch the router back to the old environment
- D. Scale the new environment to more servers
- E. Rebuild the old version from source code and redeploy it to the servers

**Answer: C** (4-option form: B). Switch the router back to the old environment

**Explanation.** In blue-green, "if anything goes wrong you switch the router back to your blue environment" (SRC-656; Lesson 3.4).

**Why the other options are wrong:**
- A: Data restore is not needed for a code rollback.
- B: This is not a canary.
- D: More servers do not fix a bad release.
- E: The old environment is still there; no rebuild needed.

**Sources:** SRC-656. **Revisit:** m21_learning_notes.md Lesson 3.4.

### 9. IT-13347 · S4.C.3.02 · scenario · D4 / L4 · CHALLENGING

**Question.** A bank has CI pipelines for an internal analytics dashboard and for its core payments switch. Which release approach fits each best?

- A. Both: continuous deployment with no human gate at any step
- B. Dashboard: continuous deployment; switch: continuous delivery
- C. Both: manual builds without any automated test stage
- D. Switch: deploy straight from developer laptops at night
- E. Dashboard: continuous delivery; switch: continuous deployment

**Answer: B** (4-option form: D). Dashboard: continuous deployment; switch: continuous delivery

**Explanation.** Low-risk internal tools suit automatic release; high-risk regulated systems keep a manual approval gate within change management (SRC-081; Lesson 3.2).

**Why the other options are wrong:**
- A: The payments switch needs an approval gate.
- C: Both should keep automated tests.
- D: Laptop deployments bypass controls.
- E: This reverses the risk logic.

**Sources:** SRC-081. **Revisit:** m21_learning_notes.md Lesson 3.2.

### 10. IT-13348 · S4.C.3.04 · scenario · D4 / L4 · CHALLENGING

**Question.** A new fraud-scoring model changes which transactions are flagged. The team wants to measure its real impact before all customers are affected. Which strategy fits best?

- A. Blue-green: switch all traffic at once, then watch
- B. Big-bang: deploy to all regions at the same moment
- C. Rolling: replace every instance within a few minutes
- D. Canary: send a small share of traffic first and ramp up
- E. Manual: copy the new model to each server by hand

**Answer: D** (4-option form: D). Canary: send a small share of traffic first and ramp up

**Explanation.** A canary routes a subset of users to the new version, monitors metrics while ramping up and reroutes users back if needed (SRC-657; Lesson 3.4).

**Why the other options are wrong:**
- A: Blue-green exposes everyone at once.
- B: Big bang gives no gradual measurement.
- C: A rolling update reaches everyone quickly.
- E: Manual copying adds risk and no measurement.

**Sources:** SRC-657. **Revisit:** m21_learning_notes.md Lesson 3.4.

## PS-M21-U4: Unit 4: Availability, scalability, observability, backup, recovery and production-support fundamentals

| # | Item | Microtopic | Key (5-opt) | Key (4-opt) | D / L |
|---|---|---|---|---|---|
| 1 | IT-13349 | S4.C.4.01 | C | C | D1 / L1 |
| 2 | IT-13350 | S4.C.4.04 | E | B | D1 / L1 |
| 3 | IT-13351 | S4.C.4.06 | D | D | D1 / L1 |
| 4 | IT-13352 | S4.C.4.02 | A | C | D2 / L2 |
| 5 | IT-13353 | S4.C.4.03 | D | D | D2 / L2 |
| 6 | IT-13354 | S4.C.4.04 | A | A | D2 / L2 |
| 7 | IT-13355 | S4.C.4.05 | B | B | D2 / L2 |
| 8 | IT-13356 | S4.C.4.05 | C | D | D2 / L2 |
| 9 | IT-13357 | S4.C.4.06 | B | A | D2 / L2 |
| 10 | IT-13358 | S4.C.4.06 | D | C | D2 / L2 |
| 11 | IT-13359 | S4.C.4.06 | E | A | D2 / L2 |
| 12 | IT-13360 | S4.C.4.03 | C | D | D3 / L3 |
| 13 | IT-13361 | S4.C.4.01 | D | C | D3 / L3 |
| 14 | IT-13362 | S4.C.4.04 | A | A | D3 / L3 |
| 15 | IT-13363 | S4.C.4.05 | C | B | D3 / L3 |
| 16 | IT-13364 | S4.C.4.01 | B | C | D3 / L3 |
| 17 | IT-13365 | S4.C.4.02 | A | B | D4 / L4 |
| 18 | IT-13366 | S4.C.4.03 | A | B | D4 / L4 |
| 19 | IT-13367 | S4.C.4.05 | D | B | D4 / L4 |

### 1. IT-13349 · S4.C.4.01 · conceptual · D1 / L1 · FOUNDATION

**Question.** How does an SLA differ from an SLO?

- A. An SLA measures latency; an SLO measures cost
- B. An SLA is an internal engineering goal with no consequences if it is missed
- C. An SLA is a contract with consequences if missed
- D. They are two names for the same target
- E. An SLO is a contract with penalties if missed

**Answer: C** (4-option form: C). An SLA is a contract with consequences if missed

**Explanation.** An SLO is a target value for an SLI; an SLA is an agreement with consequences when objectives are missed (SRC-462; Lesson 4.1).

**Why the other options are wrong:**
- A: Both can cover any SLI.
- B: That describes an SLO.
- D: They differ in consequences.
- E: This swaps them.

**Sources:** SRC-462. **Revisit:** m21_learning_notes.md Lesson 4.1.

### 2. IT-13350 · S4.C.4.04 · conceptual · D1 / L1 · FOUNDATION

**Question.** What does the 3-2-1 backup rule recommend?

- A. Backups every three hours kept for 21 days
- B. Three servers, two data centres, one cloud region
- C. Three full backups every two days for one month
- D. Three incrementals, two differentials, one full
- E. Three copies, on two media types, one copy off-site

**Answer: E** (4-option form: B). Three copies, on two media types, one copy off-site

**Explanation.** Keep three copies of data on two different types of media, with at least one copy off-site (SRC-664; Lesson 4.4).

**Why the other options are wrong:**
- A: That is a retention policy.
- B: That describes infrastructure, not copies.
- C: That is a schedule, not the rule.
- D: That mixes backup types.

**Sources:** SRC-664. **Revisit:** m21_learning_notes.md Lesson 4.4.

### 3. IT-13351 · S4.C.4.06 · conceptual · D1 / L1 · FOUNDATION

**Question.** What is the main goal of incident management during an outage?

- A. Find and blame the person responsible
- B. Complete the root-cause analysis first
- C. Rewrite the affected application
- D. Restore the service to normal operation
- E. Approve the next scheduled change

**Answer: D** (4-option form: D). Restore the service to normal operation

**Explanation.** Incident management responds to unplanned events to restore the service to its operational state; root-cause analysis follows afterwards (SRC-677; Lesson 4.6).

**Why the other options are wrong:**
- A: Blame is avoided.
- B: RCA comes after restoring service.
- C: Rewrites are not incident response.
- E: Change approval is a separate process.

**Sources:** SRC-677. **Revisit:** m21_learning_notes.md Lesson 4.6.

### 4. IT-13352 · S4.C.4.02 · conceptual · D2 / L2 · FOUNDATION

**Question.** What is horizontal scaling?

- A. Adding more instances to share the load
- B. Raising the CPU clock of a server
- C. Moving a database to faster disks
- D. Adding more memory to a running Pod
- E. Upgrading one server to a larger size

**Answer: A** (4-option form: C). Adding more instances to share the load

**Explanation.** Horizontal scaling adds instances of a resource to distribute load; vertical scaling adds capacity to an existing resource (SRC-672; Lesson 4.2).

**Why the other options are wrong:**
- B: That is a vertical change too.
- C: That is a vertical upgrade.
- D: That is vertical scaling of a Pod.
- E: That is vertical scaling.

**Sources:** SRC-672. **Revisit:** m21_learning_notes.md Lesson 4.2.

### 5. IT-13353 · S4.C.4.03 · conceptual · D2 / L2 · FOUNDATION

**Question.** In observability, what does a trace show?

- A. The list of open defects in a release
- B. The total monthly cloud bill broken down by team and by service
- C. One event recorded as a line of text
- D. The path of one request through the services
- E. A single number sampled every minute

**Answer: D** (4-option form: D). The path of one request through the services

**Explanation.** OpenTelemetry: traces are "the path of a request through your application"; metrics are runtime measurements; logs record events (SRC-660; Lesson 4.3).

**Why the other options are wrong:**
- A: That is a defect list.
- B: That is a cost report.
- C: That is a log.
- E: That is a metric.

**Sources:** SRC-660. **Revisit:** m21_learning_notes.md Lesson 4.3.

### 6. IT-13354 · S4.C.4.04 · conceptual · D2 / L2 · FOUNDATION

**Question.** What does a differential backup contain?

- A. All changes since the last full backup
- B. Only files deleted since the previous week
- C. A complete copy of all data every time
- D. Only the database transaction logs of one day
- E. Only changes since the last backup of any type

**Answer: A** (4-option form: A). All changes since the last full backup

**Explanation.** A differential captures data changed since the most recent full backup, its base (SRC-665; Lesson 4.4).

**Why the other options are wrong:**
- B: Backups copy data, not just deletions.
- C: That is a full backup.
- D: Log backups are a separate type.
- E: That is an incremental backup.

**Sources:** SRC-665. **Revisit:** m21_learning_notes.md Lesson 4.4.

### 7. IT-13355 · S4.C.4.05 · conceptual · D2 / L2 · FOUNDATION

**Question.** What does the recovery point objective (RPO) describe?

- A. The location of the disaster-recovery site
- B. The point in time to which data can be recovered
- C. The total outage the business will tolerate
- D. The number of DR drills held each year
- E. The maximum time a system may stay unavailable

**Answer: B** (4-option form: B). The point in time to which data can be recovered

**Explanation.** RPO is the point in time before a disruption to which data can be recovered, i.e. the acceptable data-loss window; RTO is the maximum downtime (SRC-669; Lesson 4.5).

**Why the other options are wrong:**
- A: Site location is a separate decision.
- C: That is MTD.
- D: Drill frequency is a practice, not RPO.
- E: That is RTO.

**Sources:** SRC-669. **Revisit:** m21_learning_notes.md Lesson 4.5.

### 8. IT-13356 · S4.C.4.05 · conceptual · D2 / L2 · FOUNDATION

**Question.** Which description fits a warm disaster-recovery site?

- A. Fully mirrored with real-time data replication and ready to take over at once
- B. Empty space with power and cooling only
- C. Partly equipped, with some hardware, software and links
- D. A tape vault with no computing equipment
- E. The production data centre itself

**Answer: C** (4-option form: D). Partly equipped, with some hardware, software and links

**Explanation.** NIST: warm sites are partially equipped with some or all system hardware, software, telecommunications and power; cold sites have space and infrastructure; mirrored sites replicate in real time (SRC-669; Lesson 4.5).

**Why the other options are wrong:**
- A: That is a mirrored site.
- B: That is a cold site.
- D: A vault stores media only.
- E: A DR site is separate from production.

**Sources:** SRC-669. **Revisit:** m21_learning_notes.md Lesson 4.5.

### 9. IT-13357 · S4.C.4.06 · conceptual · D2 / L2 · FOUNDATION

**Question.** What makes a postmortem "blameless"?

- A. It is kept secret from the team involved
- B. It seeks causes without faulting individuals
- C. It is held only when no one made a mistake, so no individual can be blamed
- D. It is written without naming any systems
- E. It skips root causes to save time

**Answer: B** (4-option form: A). It seeks causes without faulting individuals

**Explanation.** A blameless postmortem records impact, actions, root causes and follow-ups while avoiding indicting any individual or team (SRC-668; Lesson 4.6).

**Why the other options are wrong:**
- A: Postmortems are shared to learn.
- C: Mistakes are expected and analysed.
- D: Systems are named; people are not blamed.
- E: Root causes are central.

**Sources:** SRC-668. **Revisit:** m21_learning_notes.md Lesson 4.6.

### 10. IT-13358 · S4.C.4.06 · conceptual · D2 / L2 · FOUNDATION

**Question.** A routine, low-risk certificate renewal follows a documented, pre-approved procedure. Which change type is it?

- A. Major incident
- B. Normal change needing CAB review
- C. Unauthorised change
- D. Standard change
- E. Emergency change

**Answer: D** (4-option form: C). Standard change

**Explanation.** Standard changes are low-risk, commonly repeated and pre-approved; normal changes may need CAB approval; emergency changes address urgent issues (SRC-675; Lesson 4.6).

**Why the other options are wrong:**
- A: It is a change, not an incident.
- B: It is already pre-approved.
- C: It follows an approved procedure.
- E: Nothing urgent is described.

**Sources:** SRC-675. **Revisit:** m21_learning_notes.md Lesson 4.6.

### 11. IT-13359 · S4.C.4.06 · conceptual · D2 / L2 · FOUNDATION

**Question.** What is a runbook?

- A. A dashboard that shows the four golden signals for every production service
- B. A contract with a cloud provider
- C. A record of who caused an outage
- D. A list of approved cloud regions
- E. A step-by-step guide for a commonly repeated task

**Answer: E** (4-option form: A). A step-by-step guide for a commonly repeated task

**Explanation.** PagerDuty: a runbook is a detailed how-to guide for a commonly repeated task or procedure; playbooks cover the wider response (SRC-676; Lesson 4.6).

**Why the other options are wrong:**
- A: That is monitoring.
- B: That is a service agreement.
- C: Blame is not recorded in runbooks.
- D: That is a policy list.

**Sources:** SRC-676. **Revisit:** m21_learning_notes.md Lesson 4.6.

### 12. IT-13360 · S4.C.4.03 · conceptual · D3 / L3 · STANDARD

**Question.** Which set lists the four golden signals for monitoring a user-facing system?

- A. CPU, disk, memory, temperature
- B. Severity, priority, owner, status
- C. Latency, traffic, errors, saturation
- D. Uptime, cost, users, revenue
- E. Logs, traces, metrics, baggage

**Answer: C** (4-option form: D). Latency, traffic, errors, saturation

**Explanation.** Google SRE names latency, traffic, errors and saturation as the four golden signals (SRC-344; Lesson 4.3).

**Why the other options are wrong:**
- A: These are resource metrics, not the golden set.
- B: These are defect fields.
- D: These are business metrics.
- E: These are OpenTelemetry signal types.

**Sources:** SRC-344. **Revisit:** m21_learning_notes.md Lesson 4.3.

### 13. IT-13361 · S4.C.4.01 · application · D3 / L3 · STANDARD

**Question.** A service targets 99.9% availability over a 365-day year. About how much downtime does that allow?

- A. 52.56 minutes
- B. 87.6 hours
- C. 43.2 minutes
- D. 8.76 hours
- E. 5.26 minutes

**Answer: D** (4-option form: C). 8.76 hours

**Explanation.** 0.1% of 525,600 minutes = 525.6 minutes ≈ 8.76 hours (DERIVED; SRC-662 gives 52.56 minutes for 99.99%; Lesson 4.1).

**Why the other options are wrong:**
- A: 52.56 minutes is 99.99%.
- B: 87.6 hours is 99%.
- C: 43.2 minutes is 99.9% of a 30-day month.
- E: 5.26 minutes is 99.999%.

**Sources:** SRC-662. **Revisit:** m21_learning_notes.md Lesson 4.1.

### 14. IT-13362 · S4.C.4.04 · application · D3 / L3 · STANDARD

**Question.** A full backup runs on Sunday and incremental backups run Monday, Tuesday and Wednesday nights. The system fails on Thursday morning. How many backup sets are needed to restore it?

- A. 4
- B. 1
- C. 5
- D. 2
- E. 3

**Answer: A** (4-option form: A). 4

**Explanation.** Restore the last full backup and every subsequent incremental: Sunday + Mon + Tue + Wed = 4 (SRC-666; Lesson 4.4).

**Why the other options are wrong:**
- B: One would need a full backup on Wednesday.
- C: There are only four sets.
- D: Two would be correct for differentials (full + latest differential).
- E: Three misses one incremental or the full.

**Sources:** SRC-666. **Revisit:** m21_learning_notes.md Lesson 4.4.

### 15. IT-13363 · S4.C.4.05 · application · D3 / L3 · STANDARD

**Question.** Backups of a loan system run every 4 hours; the last completed at 08:00. The system fails at 11:30 and is restored at 15:30. What data loss and downtime occurred?

- A. 7.5 hours of data lost; 4 hours of downtime
- B. No data lost; 4 hours of downtime
- C. 3.5 hours of data lost; 4 hours of downtime
- D. 4 hours of data lost; 3.5 hours of downtime
- E. 3.5 hours of data lost; 7.5 hours of downtime

**Answer: C** (4-option form: B). 3.5 hours of data lost; 4 hours of downtime

**Explanation.** Data since the 08:00 backup is lost (08:00 to 11:30 = 3.5 h, achieved RPO); downtime is 11:30 to 15:30 = 4 h (achieved RTO) (DERIVED; SRC-669; Lesson 4.5).

**Why the other options are wrong:**
- A: 7.5 h counts from the backup to restoration.
- B: Changes after 08:00 were not backed up.
- D: This swaps the two.
- E: 7.5 h is not the outage.

**Sources:** SRC-669. **Revisit:** m21_learning_notes.md Lesson 4.5.

### 16. IT-13364 · S4.C.4.01 · scenario · D3 / L3 · STANDARD

**Question.** Internet banking runs on six app servers behind two load balancers, all using one database server. Which component is the single point of failure?

- A. The pair of load balancers
- B. The single database server
- C. The DNS name of the site
- D. The six application servers
- E. The customers' browsers

**Answer: B** (4-option form: C). The single database server

**Explanation.** A SPOF is a component whose failure stops the whole service; the database has no redundant copy (Lesson 4.1).

**Why the other options are wrong:**
- A: Two load balancers are redundant.
- C: DNS is not the issue described.
- D: Six servers are redundant.
- E: Browsers are on the client side.

**Sources:** SRC-462. **Revisit:** m21_learning_notes.md Lesson 4.1.

### 17. IT-13365 · S4.C.4.02 · scenario · D4 / L4 · CHALLENGING

**Question.** A loan portal stores half-filled forms in each server's memory. When servers are added or removed during a campaign, customers lose their forms. What is the right fix?

- A. Move session state to a shared store and make servers stateless
- B. Add more memory to every server in the web tier
- C. Stop auto-scaling and buy one much larger server instead
- D. Pin each customer to one server permanently, so the session is never moved elsewhere
- E. Ask customers to finish forms in a single sitting

**Answer: A** (4-option form: B). Move session state to a shared store and make servers stateless

**Explanation.** Design applications to be stateless; keep state in an external store so any instance can serve any request and instances can be added or removed (SRC-672; Lesson 4.2).

**Why the other options are wrong:**
- B: More memory does not stop loss on scale-in.
- C: Vertical scaling keeps a SPOF and limits growth.
- D: Pinning breaks when that server fails or scales in.
- E: This ignores the design fault.

**Sources:** SRC-672. **Revisit:** m21_learning_notes.md Lesson 4.2.

### 18. IT-13366 · S4.C.4.03 · scenario · D4 / L4 · CHALLENGING

**Question.** An LLM assistant's monthly model bill doubles while request volume stays flat. Which observation would best locate the cause?

- A. Tokens per request over time, with traces of each step
- B. The count of open defects in the tracker
- C. The number of customer accounts opened that month
- D. CPU use of the web servers hosting the chat page
- E. Disk space used by application log files

**Answer: A** (4-option form: B). Tokens per request over time, with traces of each step

**Explanation.** LLM cost is driven by tokens; tracking input/output tokens per request and tracing retrieval and model steps shows what changed (SRC-660; Lesson 4.3 worked example).

**Why the other options are wrong:**
- B: Defect counts do not explain cost.
- C: Accounts opened do not change tokens per request.
- D: Web CPU does not drive model cost.
- E: Log disk does not affect model billing.

**Sources:** SRC-660. **Revisit:** m21_learning_notes.md Lesson 4.3.

### 19. IT-13367 · S4.C.4.05 · scenario · D4 / L4 · CHALLENGING

**Question.** A payments system needs RPO of at most 15 minutes and RTO of at most 1 hour. It now has nightly backups and a cold site. What change best meets the targets?

- A. Add more application servers in the same data centre
- B. Move the nightly backup to 2 am and keep the cold site as it is
- C. Take weekly full backups instead of nightly incremental backups
- D. Continuous replication to a hot or warm-standby site, tested in drills
- E. Write a longer DR document and keep the existing setup

**Answer: D** (4-option form: B). Continuous replication to a hot or warm-standby site, tested in drills

**Explanation.** RPO depends on how recent the recoverable data is (continuous replication); RTO depends on site readiness (hot or warm standby); drills prove both (SRC-669, SRC-663; Lesson 4.5).

**Why the other options are wrong:**
- A: Same-site servers do not help in a site disaster.
- B: Backup timing still allows up to 24 h of loss, and a cold site takes days.
- C: Less frequent backups worsen RPO.
- E: Documents do not change capability.

**Sources:** SRC-669, SRC-663. **Revisit:** m21_learning_notes.md Lesson 4.5.
