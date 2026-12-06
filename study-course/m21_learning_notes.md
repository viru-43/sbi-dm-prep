# Module M21: Cloud, Containers, CI/CD and Production Operations (learning notes)

**Course:** SBI Deputy Manager (Data Scientist) personal study course, Professional Knowledge paper
**Module:** M21. Position 21 of 21 in the canonical order and in the recommended study sequence (Phase 2, last module). It builds on web and application architecture (M13), version control (M03), APIs and integration (M15, M17), security (M18, M19) and testing (M20).
**Official scope:** Section iv "Security, Testing, Cloud & Deployment Basics", subsection S4.C "Cloud and Deployment": bullets S4.C.1, S4.C.2, S4.C.3 and S4.C.4 (22 microtopics: 20 taught lessons, 1 beyond-syllabus box, 1 Manager-syllabus box)
**Version:** m21 v1 (draft), 5 December 2026. Fast-moving facts are dated "as of 2026-12-05".
**Status:** DRAFT_FOR_REVIEW. The academic package v1.1.1 governs content; the study-first policy (`policy/revision_rules_effective.json`) governs how you use it. The official SBI syllabus (SRC-001) is the final authority.

---

## How to use these notes

1. **Read the prerequisites recap (below).** It restates the server, network, version-control and testing ideas this module uses.
2. **Study one lesson at a time.** Unit 1 covers what cloud computing is and how banks use it. Unit 2 covers virtual machines, containers and Kubernetes. Unit 3 covers CI/CD and deployment strategies. Unit 4 covers availability, scaling, observability, backup, recovery and production support.
3. **Finish each unit.** Each unit ends with a comparison table, misconceptions, banking applications and a revision summary.
4. **Then practise that unit** (`PS-M21-U1` to `PS-M21-U4` in `m21_practice_questions.json`). Check answers in `m21_answer_key.md` only after you finish.
5. **Log every miss** with an error tag (`CONCEPT_GAP`, `CONFUSION_BETWEEN_SIMILAR_TERMS`, `MISREAD_QUESTION`, `CALCULATION_SLIP`, `TIME_PRESSURE_GUESS`, `OVERTHINKING_CHANGED_CORRECT`, `OUT_OF_SYLLABUS_UNKNOWN`).

**References to other modules.** Mentions of other modules are pointers for context only. Ideas used from them are restated here first.

**Optional boxes.**
- `S4.C.1.04` (serverless / FaaS) is classified ENRICHMENT in the package (not named in either syllabus). It is in an "Optional · Beyond syllabus" box with no practice questions.
- `S4.C.3.05` (shift-left security in pipelines: SAST, DAST, dependency scanning) is classified MANAGER_ADJACENT (named only in the Manager syllabus). It is in an "Optional · Manager syllabus" box with no practice questions.

Neither box counts towards readiness.

**Supporting lesson.** `S4.C.2.06` (hypervisor types: Type 1 and Type 2; paravirtualisation) is classified SUPPORTING in the package. It is taught as a lesson with practice questions, because an analysed ISRO question tests paravirtualisation. The package notes that the Type 1/Type 2 terms also appear in the Manager syllabus; the package classification governs.

**Provider neutrality.** Cloud providers are used as examples only (AWS, Microsoft Azure, Google). Where a fact belongs to one provider, the text names it. Questions test the general concept.

### Label legend

Labels are the same as in M09: `[FACT · SRC-xxx]` (stated in an inspected source), `[EXPLANATION]` (the author's teaching explanation), `[ILLUSTRATIVE]` (invented example), `[DERIVED]` (arithmetic on sourced facts), `[VERSIONED as of 2026-12-05]` (fast-moving fact), `[DESIGN]` (a course choice), `[HYPOTHESIS]` (untested inference about the exam), `[FLAG]` (not fully supported; treat with caution). Badges: `EXPLICIT`, `IMPLIED`, `SUPPORTING`, `OPTIONAL · MANAGER SYLLABUS`.

**Source access note.** Sources are NIST SP 800-145 (cloud definition) and SP 800-34 Rev. 1 (contingency planning), the RBI Master Direction on Outsourcing of IT Services (2023) and RBI's payment-data storage circular, Kubernetes, Docker, OpenTelemetry, GitHub Actions and Jenkins documentation, Google's SRE book, martinfowler.com articles, the Xen paper, cloud-provider documentation (AWS, Microsoft) and practitioner references (Red Hat, Atlassian, PagerDuty, Veeam). New sources were read through a web-fetch tool that returns an extract; quotes are as returned. Access methods are in `m21_source_additions.csv`.

### Exam facts that frame this module

- `[FACT · SRC-001]` Section iv (Security, Testing, Cloud & Deployment Basics) has 10 questions and 17 marks. There is no negative marking and no calculator.
- `[FACT · external_question_analysis.csv]` Four analysed external questions map to S4.C, all from the ISRO 2023 Scientist/Engineer paper: private cloud as a deployment model (S4.C.1.02), renting extra capacity for spikes (elasticity, S4.C.1.01), virtualisation vs dual boot (S4.C.2.01), and paravirtualisation (S4.C.2.06). They are pattern evidence only: 4-option recognition questions. None maps to S4.C.3 or S4.C.4.
- `[DESIGN]` SBI publishes no topic weightage. Nothing here claims how many questions a topic will get.

---

## Prerequisites recap

`[DESIGN]` The package lists no prerequisite bullets for S4.C. This module uses only these ideas:

| Idea used here | Short recap | Full lesson |
|---|---|---|
| Server, operating system, process | `[EXPLANATION]` A server is a computer that runs services for others. Its **operating system** (OS) manages hardware; its **kernel** is the core of the OS. A running program is a **process**. | M13 |
| Client-server and HTTP | `[EXPLANATION]` Clients send requests over a network to servers, which respond; web and API traffic uses HTTP. | M13, M15 |
| Version control and main branch | `[FACT · SRC-264]` In trunk-based development, developers collaborate in a single branch (trunk) and avoid long-lived branches; this enables continuous integration. | M03 |
| Automated tests, regression, smoke tests | `[EXPLANATION]` Automated tests check code after every change; regression tests confirm nothing else broke; smoke tests check a build is stable enough to test. | M20 |
| Stateless service, load balancer | `[EXPLANATION]` A **stateless** service keeps no user session in its own memory, so any copy can serve any request; a **load balancer** spreads requests across copies. | M13 |
| SLI and SLO | `[FACT · SRC-462]` An SLI is a quantitative measure of service level (latency, error rate, availability); an SLO is a target value for an SLI; an SLA is a contract with consequences if missed. | M13 |

If one of these still feels unclear, the recap is enough for this module.

---

## Module map

| Unit | Official bullet (verbatim, SRC-001) | Lessons (microtopic IDs, in teaching order) | Est. minutes (package) |
|---|---|---|---|
| 1 | S4.C.1 "Cloud-computing characteristics; public, private and hybrid cloud; IaaS, PaaS and SaaS" | S4.C.1.01, .02, .03, .05 (+ optional box .04 beyond syllabus) | 50 (+6 optional) |
| 2 | S4.C.2 "Virtual machines, containers and Kubernetes basics" | S4.C.2.01, .02, .03, .04, .05, .06 (supporting) | 95 |
| 3 | S4.C.3 "Continuous Integration and Continuous Delivery/Deployment concepts" | S4.C.3.01, .02, .03, .04 (+ optional box .05 Manager syllabus) | 60 (+6 optional) |
| 4 | S4.C.4 "Availability, scalability, observability, backup, recovery and production-support fundamentals" | S4.C.4.01, .02, .03, .04, .05, .06 | 100 |
| | **Total** | **22 microtopics**: 20 taught lessons (14 explicit, 5 implied, 1 supporting), 2 optional boxes | **305 core (+12 optional)** |

`[DESIGN]` Suggested schedule at 15.5 hours a week: Units 1 and 3 in one weekday block each, Unit 2 across a weekday block and part of a weekend block, Unit 4 in a weekend block, then the four practice sets with mistakes review.

---

## Unit 1. Cloud-computing characteristics; public, private and hybrid cloud; IaaS, PaaS and SaaS (S4.C.1)

**Official bullet (verbatim, SRC-001):** "Cloud-computing characteristics; public, private and hybrid cloud; IaaS, PaaS and SaaS"

### Unit learning objectives

By the end of this unit you should be able to:

1. State the five NIST essential characteristics of cloud computing.
2. Choose between public, private, hybrid and community cloud for a scenario.
3. Distinguish IaaS, PaaS and SaaS and apply the shared-responsibility model.
4. Explain the data-localisation and regulatory points a bank must consider when using cloud.

### The big picture

```mermaid
flowchart TB
    subgraph Responsibility["Who manages what"]
      direction LR
      ONP[On-premises: bank manages everything]
      IAAS[IaaS: bank manages OS, runtime, apps, data]
      PAAS[PaaS: bank manages apps and data]
      SAAS[SaaS: bank manages its data, users, settings]
    end
    ONP --> IAAS --> PAAS --> SAAS
```

`[EXPLANATION]` Cloud computing means renting computing (servers, storage, databases, software) over a network, on demand, and paying for what you use, instead of buying and running everything yourself. Two questions describe any cloud setup: **where** it runs and who can use it (deployment model), and **how much** the provider manages (service model). For a bank, a third question is always present: **what the regulator requires** about data location, audit and control.

---

### Lesson 1.1 · S4.C.1.01 · Cloud characteristics (NIST): on-demand self-service, broad network access, resource pooling, rapid elasticity, measured service · `EXPLICIT` · P1 · max L2

**Learning objectives**
- List and explain the five essential characteristics.
- Recognise each characteristic in a scenario.

**Concept**

`[FACT · SRC-022]` NIST SP 800-145 defines five essential characteristics:
- **On-demand self-service:** a consumer can "unilaterally provision computing capabilities, such as server time and network storage, as needed automatically without requiring human interaction with each service provider."
- **Broad network access:** capabilities "are available over the network and accessed through standard mechanisms" from heterogeneous clients (mobile phones, tablets, laptops, workstations).
- **Resource pooling:** the provider's resources "are pooled to serve multiple consumers using a multi-tenant model", dynamically assigned according to demand, with "a sense of location independence": the customer generally does not control the exact location but "may be able to specify location at a higher level of abstraction (e.g., country, state, or datacenter)."
- **Rapid elasticity:** capabilities "can be elastically provisioned and released, in some cases automatically, to scale rapidly outward and inward commensurate with demand."
- **Measured service:** cloud systems "automatically control and optimize resource use by leveraging a metering capability"; usage "can be monitored, controlled, and reported, providing transparency for both the provider and consumer."

`[EXPLANATION]` Memory aid: **O-B-R-R-M** (On-demand, Broad access, Resource pooling, Rapid elasticity, Measured). Elasticity is what lets a bank rent extra capacity for a few hours on salary day and release it afterwards; measured service is why the bill reflects actual use (pay-as-you-go).

`[ILLUSTRATIVE]`

| Scenario | Characteristic |
|---|---|
| A data scientist starts a GPU server from a web console in two minutes, without raising a ticket with the provider | On-demand self-service |
| The UPI app's servers scale from 20 to 200 during a festival sale and back afterwards | Rapid elasticity |
| Many customers share the provider's data centres, isolated from each other | Resource pooling (multi-tenancy) |
| Monthly bill shows CPU-hours and GB stored per project | Measured service |
| Staff use the same service from laptops, tablets and phones | Broad network access |

**Common mistakes**
- Treating "virtualisation" or "pay-as-you-go" as one of the five names: pay-as-you-go is a consequence of measured service.
- Confusing elasticity (scaling with demand) with resource pooling (sharing among tenants).

**Exam takeaways**
- Five NIST characteristics: on-demand self-service, broad network access, resource pooling, rapid elasticity, measured service (SRC-022).
- Renting extra capacity for spikes = rapid elasticity.

---

### Lesson 1.2 · S4.C.1.02 · Deployment models: public, private, hybrid (and community) cloud · `EXPLICIT` · P1 · max L5 · banking context

**Learning objectives**
- Define the four NIST deployment models.
- Evaluate which model fits a banking workload, with reasons.

**Concept**

`[FACT · SRC-022]` NIST SP 800-145:
- **Private cloud:** "provisioned for exclusive use by a single organization comprising multiple consumers (e.g., business units). It may be owned, managed, and operated by the organization, a third party, or some combination of them, and it may exist on or off premises."
- **Community cloud:** "provisioned for exclusive use by a specific community of consumers from organizations that have shared concerns (e.g., mission, security requirements, policy, and compliance considerations)."
- **Public cloud:** "provisioned for open use by the general public … It exists on the premises of the cloud provider."
- **Hybrid cloud:** "a composition of two or more distinct cloud infrastructures (private, community, or public) that remain unique entities, but are bound together by standardized or proprietary technology that enables data and application portability (e.g., cloud bursting for load balancing between clouds)."

`[EXPLANATION]`

| Model | Who uses it | Strengths | Concerns |
|---|---|---|---|
| Public | Any customer | Lowest upfront cost, huge elasticity, managed services | Shared infrastructure; data location and regulatory controls must be configured and contracted |
| Private | One organisation | Maximum control; easier to meet strict data rules | Higher cost; limited elasticity; bank runs or pays for capacity |
| Hybrid | One organisation using private + public together | Sensitive systems stay private; burst or innovate on public | Integration, consistent security and networking across both |
| Community | Several organisations with shared concerns | Shared cost with shared compliance needs | Governance among members |

`[EXPLANATION]` "Private" does not mean "on premises": a private cloud can be hosted by a third party, as long as it is for one organisation's exclusive use.

**Worked example (L5 evaluation)** `[ILLUSTRATIVE]`

A bank wants (a) to keep core-banking and payment data under tight control in India, (b) to train fraud models on large anonymised datasets that need hundreds of GPUs for a few days each month, and (c) to use an email and collaboration service. Evaluation: core banking on a private cloud (control, regulatory comfort); model training on a public cloud region in India using anonymised data (elasticity, pay only for days used); collaboration as SaaS from a vetted provider. Together this is a **hybrid** strategy. A pure public choice would need strong contractual and technical controls for core data; a pure private choice would waste money on idle GPUs.

**Common mistakes**
- Equating private cloud with on-premises.
- Calling any use of two providers "hybrid": hybrid means distinct infrastructures (for example private + public) bound together with data and application portability.

**Exam takeaways**
- Private = one organisation (on or off premises); public = open use, provider premises; community = shared concerns; hybrid = two or more bound together, e.g. cloud bursting (SRC-022).
- Banks often choose hybrid: sensitive workloads private, elastic or innovative workloads public.

---

### Lesson 1.3 · S4.C.1.03 · Service models: IaaS, PaaS, SaaS with examples; shared-responsibility model · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Distinguish IaaS, PaaS and SaaS by what the customer controls.
- Apply the shared-responsibility model.

**Concept**

`[FACT · SRC-022]` NIST SP 800-145:
- **SaaS:** the consumer uses "the provider's applications running on a cloud infrastructure" and does not manage the infrastructure "or even individual application capabilities, with the possible exception of limited user-specific application configuration settings."
- **PaaS:** the consumer deploys "consumer-created or acquired applications created using programming languages, libraries, services, and tools supported by the provider", does not manage servers, OS or storage, "but has control over the deployed applications and possibly configuration settings for the application-hosting environment."
- **IaaS:** the consumer provisions "processing, storage, networks, and other fundamental computing resources" and can "deploy and run arbitrary software, which can include operating systems and applications"; it controls "operating systems, storage, and deployed applications" and possibly limited networking components (such as host firewalls).

`[FACT · SRC-637]` AWS describes its shared responsibility model (provider-specific wording) as security "of" the cloud (AWS protects "the infrastructure that runs all of the services") versus security "in" the cloud (the customer is responsible for its data, applications and the configuration of security controls). For an IaaS virtual machine (Amazon EC2) the customer manages the guest operating system, installed software and instance firewall; for abstracted services the provider operates the infrastructure, operating system and platform, while the customer still manages its data, encryption options, classification and access permissions. `[VERSIONED as of 2026-12-05]`

`[EXPLANATION]`

| Layer | On-premises | IaaS | PaaS | SaaS |
|---|---|---|---|---|
| Data, user access | Bank | Bank | Bank | Bank |
| Application | Bank | Bank | Bank | Provider |
| Runtime, middleware | Bank | Bank | Provider | Provider |
| Operating system | Bank | Bank | Provider | Provider |
| Virtualisation, servers, storage, network | Bank | Provider | Provider | Provider |
| Data centre (physical) | Bank | Provider | Provider | Provider |

`[ILLUSTRATIVE]` Examples by type (product names change; recognise the pattern): **IaaS** = virtual machines and block storage rented by the hour; **PaaS** = a managed application platform or managed database where you deploy code or tables but never patch the OS; **SaaS** = web email, CRM, HR or collaboration software used through a browser.

`[EXPLANATION]` In every model the customer remains responsible for **its own data and who can access it**. A misconfigured public storage bucket is the customer's failure, not the provider's.

**Common mistakes**
- Thinking SaaS removes all customer responsibility: data, users and settings remain the customer's.
- Placing OS patching with the provider in IaaS: in IaaS the customer patches the guest OS.

**Exam takeaways**
- IaaS = control OS and apps; PaaS = control apps (and hosting settings); SaaS = use the provider's app (SRC-022).
- Shared responsibility: provider secures the cloud; customer secures what it puts in it, always including data and access (SRC-637, provider example).

---

### Lesson 1.4 · S4.C.1.05 · Data localisation and regulatory considerations for banks using cloud · `IMPLIED` · P2 · max L2 · banking context

**Learning objectives**
- State the main RBI requirements that affect cloud use by banks.
- Explain why data location and regulator access matter.

**Concept**

`[FACT · SRC-670]` RBI's Master Direction on Outsourcing of Information Technology Services (10 April 2023, effective 1 October 2023) applies to commercial banks (including SBI), several co-operative banks, larger NBFCs, credit information companies and all-India financial institutions, for **material** outsourcing of IT services. It provides that:
- Outsourcing does not reduce the regulated entity's obligations; its Board and senior management "shall be ultimately responsible for the outsourced activity".
- Agreements must provide for "storage of data (as applicable to the concerned REs) only in India as per extant regulatory requirements".
- The regulated entity, its auditors and the regulators need access to data and premises, and the agreement must recognise "the authority of regulators to perform inspection of the service provider".
- Entities must "assess the impact of concentration risk posed by multiple outsourcings to the same service provider" and have "a clear exit strategy".
- Appendix I ("Usage of Cloud Computing Services") adds cloud-specific controls (governance, provider selection, identity and access management, security controls, disaster recovery and audit) and treats cloud security as a shared responsibility between the entity and the cloud service provider.
`[VERSIONED as of 2026-12-05]`

`[FACT · SRC-120]` RBI's 2018 circular on Storage of Payment System Data requires payment system providers to store the entire payment-system data (full end-to-end transaction details) only in India.

`[EXPLANATION]` What this means in practice for a bank's cloud project:

| Consideration | Practical control |
|---|---|
| Data localisation | Use cloud regions in India for data that must stay in India; check backups, logs and disaster-recovery copies too |
| Accountability | The bank cannot outsource responsibility; due diligence, contracts and monitoring of the provider |
| Audit and inspection | Contract gives the bank, its auditors and RBI rights to audit and inspect |
| Concentration risk | Avoid critical dependence on one provider without mitigation |
| Exit | Plan how to move data and services out at contract end or failure |
| Security | Shared responsibility: bank configures access, encryption and monitoring for its workloads |

`[DESIGN]` Questions in this course test the general principles above, not paragraph numbers. Data-protection laws named only in the Manager syllabus are outside DM questions.

**Common mistakes**
- Assuming only the primary database must stay in India: replicas, backups and logs count too.
- Believing that outsourcing to a cloud provider transfers regulatory responsibility.

**Exam takeaways**
- RBI (2023): bank stays accountable; data stored in India where required; audit and inspection rights; concentration risk; exit strategy; cloud appendix (SRC-670).
- Payment-system data stored only in India (SRC-120).

> **Optional · Beyond syllabus · S4.C.1.04 · Serverless / FaaS** · ENRICHMENT · P4 · recognition only (max L2)
>
> This topic is not named in the DM syllabus (classified ENRICHMENT in the package). It carries no practice questions and does not count towards readiness.
>
> `[FACT · SRC-671]` AWS describes Lambda (one provider's function service) as "a serverless compute service" that lets you "run code without provisioning or managing servers"; you write a handler function, connect it to a trigger (an API call, a file upload, a queue message), and Lambda runs it, scaling automatically with pay-per-use billing. `[VERSIONED as of 2026-12-05]`
> `[EXPLANATION]` **Serverless / Function-as-a-Service (FaaS):** servers still exist, but the provider manages them entirely; you deploy small functions that run in response to events and pay per request and execution time. Good for spiky, event-driven tasks (for example, processing each uploaded KYC document); less suited to long-running or latency-critical services. Recognition-level takeaway: FaaS = event-triggered functions, no server management, pay per execution.

---

### Unit 1 comparisons

| Pair | A | B | Quick test |
|---|---|---|---|
| Rapid elasticity vs resource pooling | Scale with demand | Share among tenants | Is it about one customer's scale or many customers sharing? |
| On-demand self-service vs broad network access | Provision without human interaction | Reach from any standard client | Provisioning or access? |
| Private vs public | One organisation | Open to the public | Who may use it? |
| Private vs on-premises | Exclusive use (anywhere) | Physically in your building | Ownership/location vs exclusivity |
| Hybrid vs multi-provider | Distinct infrastructures bound together with portability | Several providers used separately | Are they bound together? |
| IaaS vs PaaS | You manage the OS | Provider manages the OS | Who patches the OS? |
| PaaS vs SaaS | You deploy your app | You use the provider's app | Whose application? |

### Unit 1 misconceptions checklist

- [ ] "Pay-as-you-go is one of the five NIST characteristics." It follows from measured service.
- [ ] "Private cloud must be on premises." It may be on or off premises.
- [ ] "SaaS means the provider is responsible for everything." Data and access stay with the customer.
- [ ] "In IaaS the provider patches my OS." The customer does.
- [ ] "Outsourcing moves accountability to the provider." The bank stays responsible.
- [ ] "Only production data must stay in India." Check backups, replicas and logs.

### Banking applications `[ILLUSTRATIVE]`

- Core banking and payments on private cloud or tightly controlled India regions.
- Analytics and model training bursting to public cloud in India with anonymised data (hybrid).
- SaaS for HR, collaboration and CRM, with the bank managing users, data classification and access.
- Cloud contracts with RBI audit rights, exit plans and concentration-risk review.

### Unit 1 revision summary

1. Five characteristics: on-demand self-service, broad network access, resource pooling, rapid elasticity, measured service (SRC-022).
2. Deployment models: private, community, public, hybrid (cloud bursting) (SRC-022).
3. Service models: IaaS, PaaS, SaaS; shared responsibility (SRC-022, SRC-637).
4. Banks: accountability stays with the bank, data in India where required, audit rights, concentration risk, exit (SRC-670, SRC-120).
5. Optional: serverless/FaaS (SRC-671).

---

## Unit 2. Virtual machines, containers and Kubernetes basics (S4.C.2)

**Official bullet (verbatim, SRC-001):** "Virtual machines, containers and Kubernetes basics"

### Unit learning objectives

By the end of this unit you should be able to:

1. Explain virtual machines, hypervisors and VM images.
2. Explain containers, images, layers and registries, and read a basic Dockerfile.
3. Compare VMs and containers on isolation, size and start-up time.
4. Name the main Kubernetes objects and what each does.
5. Describe self-healing, rolling updates and horizontal pod autoscaling.
6. Distinguish Type 1 from Type 2 hypervisors and explain paravirtualisation.

### The big picture

```mermaid
flowchart LR
    subgraph VM["Virtual machines"]
      HW1[Hardware] --> HV[Hypervisor] --> G1[Guest OS + app A]
      HV --> G2[Guest OS + app B]
    end
    subgraph CT["Containers"]
      HW2[Hardware] --> OS[Host OS kernel] --> RT[Container runtime] --> C1[App A + libs]
      RT --> C2[App B + libs]
    end
```

`[FACT · SRC-650]` The Kubernetes documentation describes three eras: traditional deployment on physical servers had "no way to define resource boundaries for applications"; virtualisation "allows you to run multiple Virtual Machines (VMs) on a single physical server's CPU", where "each VM is a full machine running all the components, including its own operating system"; containers "have relaxed isolation properties to share the Operating System (OS) among the applications. Therefore, containers are considered lightweight", and are "portable across clouds and OS distributions".

---

### Lesson 2.1 · S4.C.2.01 · Virtual machines: hypervisor, guest OS, VM images · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Define a virtual machine, hypervisor, host and guest.
- Explain what a VM image is.

**Concept**

`[FACT · SRC-646]` Red Hat: "A hypervisor is software that pools computing resources" and reallocates them among virtual machines; it is "sometimes called a virtual machine monitor (VMM)". "VMs contain their own operating system (OS)"; the physical machine is the host and "the many VMs that use its resources are guests".

`[EXPLANATION]`
- **Virtual machine (VM):** a software-defined computer with virtual CPU, memory, disk and network, running its own **guest OS** and applications.
- **Hypervisor:** the layer that creates VMs, shares physical resources among them and keeps them isolated.
- **VM image:** a saved template of a VM's disk (OS, installed software, configuration) used to create new identical VMs quickly, for example a "hardened RHEL with monitoring agent" image used for every new server.
- **Snapshot:** a point-in-time copy of a VM's state, useful before risky changes.

`[EXPLANATION]` Virtualisation vs dual boot: with **dual boot**, one OS runs at a time and you restart to switch; with virtualisation, several OSs run **at the same time** on one machine, each in its own VM.

**Common mistakes**
- Thinking VMs share the host's OS kernel: each VM boots its own OS.
- Confusing a VM image (template) with a running VM (instance).

**Exam takeaways**
- Hypervisor (VMM) runs multiple isolated VMs, each with its own guest OS, on one host (SRC-646).
- VM image = template for creating VMs; virtualisation runs OSs simultaneously, unlike dual boot.

---

### Lesson 2.2 · S4.C.2.02 · Containers: OS-level virtualisation, images, layers, registries; Docker basics (Dockerfile, build, run) · `EXPLICIT` · P1 · max L3

**Learning objectives**
- Explain containers as OS-level virtualisation.
- Describe images, layers and registries, and read a simple Dockerfile.

**Concept**

`[FACT · SRC-647]` Docker: "A container is an ordinary process on your computer … that runs in isolation." It "sees only the files it was started with" and "its own processes, its own network interfaces, and its own hostname"; memory and CPU can be capped. Containers share the host kernel ("every container on a machine shares that machine's kernel"), so with no guest OS to boot they are lighter and start faster; VMs give stronger isolation through the hardware boundary.

`[FACT · SRC-648]` An image is a stack of read-only layers, "each one a set of filesystem changes: files added, changed, or deleted"; "once a layer is created, it never changes." "Each Dockerfile instruction that changes files produces one layer"; Docker reuses a cached layer "only when nothing it depends on has changed", so a change in one step reruns that step and all later steps.

`[FACT · SRC-649]` "An image registry is a centralized location for storing and sharing your container images"; "Docker Hub is a public registry that anyone can use and is the default registry"; "a repository is a collection of related container images within a registry".

`[ILLUSTRATIVE]` A Dockerfile for a small model-scoring API:

```dockerfile
# Base image layer: a slim Python runtime
FROM python:3.12-slim
WORKDIR /app
# Copy the dependency list first so this layer is cached when only code changes
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
# Copy application code (changes often, so it comes last)
COPY . .
# Metadata only: default command when the container starts
CMD ["python", "serve.py"]
```

`[EXPLANATION]` Reading note: `docker build -t scoring-api:1.0 .` turns the Dockerfile into an **image**; `docker run -p 8080:8080 scoring-api:1.0` starts a **container** from it; `docker push` uploads the image to a **registry** so servers or Kubernetes can pull it. Ordering the steps from least to most frequently changed makes rebuilds fast, because unchanged layers are reused.

`[EXPLANATION]` Image vs container: an image is the immutable package (like a class); a container is a running instance of it (like an object). Many containers can run from one image.

**Common mistakes**
- Calling the running thing an image, or the stored package a container.
- Putting `COPY . .` before installing dependencies, which defeats layer caching.
- Thinking each container has its own OS kernel.

**Exam takeaways**
- Container = isolated process sharing the host kernel; lightweight, fast start (SRC-647).
- Image = read-only layers; each file-changing Dockerfile instruction adds a layer; caching (SRC-648).
- Registry stores and shares images; Docker Hub is the default public registry (SRC-649).

---

### Lesson 2.3 · S4.C.2.03 · VM vs container comparison (isolation, size, start-up time) · `IMPLIED` · P2 · max L5

**Learning objectives**
- Compare VMs and containers on isolation, size, start-up time and portability.
- Evaluate which to use for a workload.

**Concept**

`[FACT · SRC-647]` Containers share the host kernel and are lighter and faster to start; VMs boot a full OS each and offer stronger isolation through the hardware boundary.

`[FACT · SRC-650]` Containers are "considered lightweight" and "portable across clouds and OS distributions"; each VM "is a full machine … including its own operating system".

`[EXPLANATION]`

| Factor | Virtual machine | Container |
|---|---|---|
| What is virtualised | Hardware (each VM has its own OS) | Operating system (shared kernel) |
| Isolation | Stronger (hardware boundary, separate kernels) | Weaker (kernel shared; isolation by the kernel) |
| Size | Gigabytes (full OS) | Megabytes to a few hundred MB (app + libraries) |
| Start-up | Minutes (boot an OS) | Seconds or less (start a process) |
| Density | Fewer per host | Many per host |
| Different OS kernels on one host | Yes (Windows and Linux VMs together) | No (containers use the host's kernel type) |
| Typical use | Legacy apps, different OSs, strong isolation needs | Microservices, scalable APIs, CI/CD, consistent environments |

`[EXPLANATION]` They are often combined: containers run inside VMs in most clouds, giving hardware-level isolation between customers and container-level efficiency within each.

**Worked example (L5 evaluation)** `[ILLUSTRATIVE]`

A bank must run (a) a legacy Windows-only treasury application, (b) 30 small Python microservices for a mobile app that scale with traffic, and (c) a third-party analytics tool processing data from several departments with strict separation. Evaluation: (a) a VM, because it needs a Windows kernel; (b) containers, for density, fast scaling and consistent builds; (c) separate VMs (or containers inside dedicated VMs), because a shared kernel is a weaker boundary when separation is critical.

**Common mistakes**
- Claiming containers are more isolated than VMs.
- Assuming you must choose one: containers commonly run on VMs.

**Exam takeaways**
- VMs: own OS, stronger isolation, heavier, slower start. Containers: shared kernel, lighter, faster start, more portable (SRC-647, SRC-650).
- Choose by isolation need, OS requirement, scaling speed and density.

---

### Lesson 2.4 · S4.C.2.04 · Kubernetes basics: cluster, node, pod, deployment, ReplicaSet, service, namespace, ConfigMap/Secret, ingress · `EXPLICIT` · P1 · max L3

**Learning objectives**
- Name the main Kubernetes objects and what each does.
- Choose the right object for a need.

**Concept**

`[FACT · SRC-650]` Kubernetes is "a portable, extensible, open source platform for managing containerized workloads and services that facilitate both declarative configuration and automation."

`[FACT · SRC-651]` "A Kubernetes cluster consists of a control plane and one or more worker nodes." Control-plane components "manage the overall state of the cluster"; node components "run on every node, maintaining running pods"; the kubelet "ensures that Pods are running, including their containers."

`[FACT · SRC-080]` A Pod is the smallest deployable unit in Kubernetes and holds one or more containers.

`[FACT · SRC-652]` "A Deployment provides declarative updates for Pods and ReplicaSets": you describe a desired state and the Deployment controller "changes the actual state to the desired state at a controlled rate". A ReplicaSet "ensures that a specified number of Pod replicas are running at one time"; the Deployment creates and manages ReplicaSets.

`[FACT · SRC-653]` A Service is "a method for exposing a network application that is running as one or more Pods"; because "Pods are ephemeral resources" and the set of Pods changes over time, the Service abstraction lets clients reach them without tracking individual Pods. The default type assigns a cluster IP. "Ingress is not a Service type, but it acts as the entry point for your cluster", consolidating HTTP routing rules "behind a single listener".

`[FACT · SRC-650]` Kubernetes lets you "store and manage sensitive information, such as passwords, OAuth tokens, and SSH keys" and "deploy and update secrets and application configuration without rebuilding your container images".

`[EXPLANATION]`

| Object | What it is | Banking example |
|---|---|---|
| Cluster | Control plane + worker nodes | The bank's container platform |
| Node | A worker machine (VM or physical) running Pods | One VM in the cluster |
| Pod | Smallest deployable unit: one or more containers sharing network and storage | One instance of the scoring API |
| ReplicaSet | Keeps N identical Pods running | Always 4 scoring-API Pods |
| Deployment | Manages ReplicaSets; declarative updates and rollbacks | Rolls version 1.3 out to replace 1.2 |
| Service | Stable network access to a changing set of Pods, with load balancing | `scoring-api` name used by other services |
| Ingress | HTTP(S) entry point routing by host and path to Services | `api.bank.example/score` → scoring Service |
| Namespace | Logical partition of a cluster for teams or environments, with its own access rules and quotas | `fraud-dev`, `fraud-prod` |
| ConfigMap / Secret | Configuration and sensitive values injected into Pods, separate from the image | Feature flags; database password |

`[EXPLANATION]` Kubernetes is **declarative**: you state the desired state (for example "4 replicas of image v1.3") and controllers keep reconciling the actual state to match.

**Common mistakes**
- Thinking a Pod is the same as a container: a Pod can hold several.
- Connecting clients directly to Pod IPs: Pods come and go; use a Service.
- Baking passwords into images instead of using Secrets.

**Exam takeaways**
- Cluster = control plane + worker nodes; Pod = smallest unit (SRC-651, SRC-080).
- Deployment manages ReplicaSets, which keep N Pods running (SRC-652).
- Service = stable access to ephemeral Pods; Ingress = HTTP entry point (SRC-653).
- Namespace partitions; ConfigMap/Secret hold configuration and secrets outside images (SRC-650).

---

### Lesson 2.5 · S4.C.2.05 · Kubernetes capabilities: self-healing, rolling updates, horizontal pod autoscaling · `IMPLIED` · P2 · max L3

**Learning objectives**
- Explain self-healing, rolling updates and rollback, and horizontal pod autoscaling.

**Concept**

`[FACT · SRC-650]` Kubernetes provides **self-healing**: it "restarts containers that fail, replaces containers, kills containers that don't respond to your user-defined health check, and doesn't advertise them to clients until they are ready to serve"; **automated rollouts and rollbacks**: it changes "the actual state to the desired state at a controlled rate"; **service discovery and load balancing**; and **horizontal scaling** "with a simple command, with a UI, or automatically based on CPU usage."

`[FACT · SRC-652]` In a rolling update, a new ReplicaSet is created and the Deployment "gradually scales it up while scaling down the old ReplicaSet, ensuring Pods are replaced at a controlled rate"; you can "rollback to an earlier Deployment revision if the current state of the Deployment is not stable".

`[FACT · SRC-654]` "A HorizontalPodAutoscaler automatically updates a workload resource (such as a Deployment or StatefulSet), with the aim of automatically scaling capacity to match demand. Horizontal scaling means that the response to increased load is to deploy more Pods. This is different from vertical scaling, which for Kubernetes would mean assigning more resources (for example: memory or CPU) to the Pods that are already running."

**Worked example (L3 application)** `[ILLUSTRATIVE]`

A Deployment runs 4 Pods of the UPI-validation service. (1) One Pod's health check fails → Kubernetes kills and replaces it (self-healing); the Service stops sending it traffic until ready. (2) Version 2.1 is released → Pods are replaced a few at a time (rolling update), so the service stays up; error rates rise, so the team rolls back to the previous revision. (3) At 10 am on salary day CPU use doubles → the HorizontalPodAutoscaler raises replicas from 4 to 12, and lowers them again in the afternoon.

**Common mistakes**
- Thinking HPA makes each Pod bigger: that is vertical scaling; HPA adds Pods.
- Assuming a rolling update takes the whole service down.

**Exam takeaways**
- Self-healing: restart/replace failed or unhealthy containers; only ready Pods get traffic (SRC-650).
- Rolling update: replace Pods gradually; rollback to an earlier revision (SRC-652).
- HPA: more Pods for more load (horizontal), not bigger Pods (SRC-654).

---

### Lesson 2.6 · S4.C.2.06 · Hypervisor types: Type 1 (bare-metal) vs Type 2 (hosted); paravirtualisation (Type 1/2 named in Manager syllabus) · `SUPPORTING` · P3 · max L4

**Learning objectives**
- Distinguish Type 1 and Type 2 hypervisors with examples.
- Explain paravirtualisation and its trade-off.

**Concept**

`[DESIGN]` The package classifies this topic SUPPORTING. It is taught because an analysed ISRO question tests paravirtualisation; the questions stay at recognition and simple analysis.

`[FACT · SRC-646]` A **Type 1** (bare-metal/native) hypervisor "runs directly on the host's hardware to manage guest operating systems"; "KVM, Microsoft Hyper-V, and VMware vSphere are examples of a type 1 hypervisor"; it is most common in data centres and servers. A **Type 2** (hosted) hypervisor "is run on a conventional operating system as a software layer or application"; "VMware Workstation and Oracle VirtualBox are examples of a type 2 hypervisor"; it suits individual users running several OSs on a PC.

`[FACT · SRC-673]` Barham et al. ("Xen and the Art of Virtualization", SOSP 2003) present "a virtual machine abstraction similar but not identical to the underlying hardware", an approach called **paravirtualization**, which "does require modifications to the guest operating system" (application binaries need no changes) and "promises improved performance"; their modified Linux on Xen performed close to native Linux.

`[EXPLANATION]`

| | Type 1 | Type 2 | Paravirtualisation |
|---|---|---|---|
| Runs on | Hardware directly | A host OS | (A technique, used with a hypervisor such as Xen) |
| Overhead | Lower | Higher (extra OS layer) | Lower than full emulation |
| Guest OS | Unmodified | Unmodified | **Modified** to cooperate with the hypervisor |
| Typical use | Servers, cloud data centres | Developer laptops, testing | Performance-sensitive virtualisation |

`[EXPLANATION]` In **full virtualisation** the guest OS runs unmodified and does not know it is virtualised; in **paravirtualisation** the guest is modified to call the hypervisor directly for privileged operations, which reduces overhead. Modern processors' hardware support for virtualisation reduced the need for guest modification, but the concept remains.

**Common mistakes**
- Calling VirtualBox on a laptop a Type 1 hypervisor.
- Thinking paravirtualisation needs no guest changes.

**Exam takeaways**
- Type 1 = bare metal (KVM, Hyper-V, vSphere); Type 2 = hosted on an OS (Workstation, VirtualBox) (SRC-646).
- Paravirtualisation = guest OS modified to cooperate with the hypervisor; better performance (SRC-673).

---

### Unit 2 comparisons

| Pair | A | B | Quick test |
|---|---|---|---|
| VM vs container | Own OS; stronger isolation | Shared kernel; lighter, faster | Does it boot its own OS? |
| Image vs container | Immutable package | Running instance | Stored or running? |
| Registry vs repository | Central store of images | Group of related images inside it | Whole store or one project? |
| Pod vs container | Smallest Kubernetes unit, one or more containers | One isolated process | Kubernetes object or runtime process? |
| ReplicaSet vs Deployment | Keeps N Pods running | Manages ReplicaSets, updates and rollbacks | Do you need versioned rollouts? |
| Service vs Ingress | Stable access to Pods | HTTP entry point routing to Services | Layer of HTTP routing? |
| ConfigMap vs Secret | Non-sensitive configuration | Sensitive values | Is it a password or token? |
| Horizontal vs vertical scaling | More Pods | Bigger Pods | Count or size? |
| Type 1 vs Type 2 hypervisor | On hardware | On a host OS | Is there a host OS underneath? |
| Full virtualisation vs paravirtualisation | Unmodified guest | Modified guest | Was the guest OS changed? |

### Unit 2 misconceptions checklist

- [ ] "Containers each have their own kernel." They share the host kernel.
- [ ] "Containers are more isolated than VMs." VMs are more isolated.
- [ ] "A Pod is a container." A Pod may hold several containers.
- [ ] "Clients should call Pod IPs." Use a Service.
- [ ] "HPA adds CPU to Pods." It adds Pods.
- [ ] "VirtualBox is bare-metal." It is Type 2.
- [ ] "Paravirtualisation needs no OS changes." It modifies the guest.

### Banking applications `[ILLUSTRATIVE]`

- Legacy core and treasury systems on VMs; new digital channels as containers on Kubernetes.
- Standard hardened VM and container base images approved by security, stored in a private registry.
- Separate namespaces for development, UAT and production; database passwords in Secrets backed by a vault.
- HPA on payment-validation services for salary-day and festival peaks; rolling updates with quick rollback.

### Unit 2 revision summary

1. VM: hypervisor, guest OS, image; virtualisation vs dual boot (SRC-646).
2. Containers: shared kernel, images and layers, registries, Dockerfile build/run/push (SRC-647, SRC-648, SRC-649).
3. VM vs container: isolation, size, start-up, portability (SRC-647, SRC-650).
4. Kubernetes objects: cluster, node, Pod, ReplicaSet, Deployment, Service, Ingress, Namespace, ConfigMap/Secret (SRC-651, SRC-080, SRC-652, SRC-653, SRC-650).
5. Capabilities: self-healing, rolling updates and rollback, HPA (SRC-650, SRC-652, SRC-654).
6. Hypervisors: Type 1 vs Type 2; paravirtualisation (SRC-646, SRC-673).

---

## Unit 3. Continuous Integration and Continuous Delivery/Deployment concepts (S4.C.3)

**Official bullet (verbatim, SRC-001):** "Continuous Integration and Continuous Delivery/Deployment concepts"

### Unit learning objectives

By the end of this unit you should be able to:

1. Explain continuous integration and its practices.
2. Distinguish continuous delivery from continuous deployment.
3. Describe typical CI/CD pipeline stages and recognise common tools.
4. Choose between rolling, blue-green and canary deployment, and plan rollback.

### The big picture

```mermaid
flowchart LR
    C[Commit to main] --> B[Build] --> T[Automated tests] --> P[Package image] --> S[Deploy to staging + more tests]
    S --> G{Manual approval?}
    G -->|Continuous delivery: yes| PR[Production release]
    G -->|Continuous deployment: no gate| PR
    PR --> M[Monitor; roll back if needed]
```

`[EXPLANATION]` CI/CD turns "it works on my machine" into a repeatable, automated path from a code change to production. **CI** keeps everyone's code integrated and tested many times a day. **CD** keeps the software always releasable (delivery) or releases it automatically (deployment). **Deployment strategies** control how the new version reaches users safely.

---

### Lesson 3.1 · S4.C.3.01 · Continuous Integration: frequent merges, automated build and test · `EXPLICIT` · P1 · max L2

**Learning objectives**
- Define continuous integration.
- List its core practices.

**Concept**

`[FACT · SRC-655]` Martin Fowler (revised 2024): continuous integration is a practice where each team member merges changes into the shared codebase at least daily, and each integration is verified by an automated build that includes tests, so integration errors are found quickly. Practices include "Everyone Pushes Commits To the Mainline Every Day", "Make the Build Self-Testing", "Fix Broken Builds Immediately" and "Keep the Build Fast" (he suggests about ten minutes as a reasonable target).

`[FACT · SRC-264]` Trunk-based development (one shared trunk, short-lived branches) is a key enabler of continuous integration.

`[EXPLANATION]` Without CI, developers work for weeks on separate branches and then face painful "integration hell". With CI, each small merge triggers an automated build and test run on a CI server; a failure is fixed at once while the change is fresh.

**Common mistakes**
- Thinking CI means "using a CI tool": the practice is frequent integration with automated verification.
- Leaving a broken build for days.

**Exam takeaways**
- CI = merge to mainline at least daily + automated build with tests on every integration (SRC-655).
- Fix broken builds immediately; keep the build fast (SRC-655).

---

### Lesson 3.2 · S4.C.3.02 · Continuous Delivery vs Continuous Deployment (manual approval gate vs fully automatic release) · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Distinguish continuous delivery from continuous deployment.
- Decide which fits a given system.

**Concept**

`[FACT · SRC-081]` AWS (provider explainer): with **continuous delivery**, every code change is built, tested and prepared for release, with a **manual approval** before production; with **continuous deployment**, changes that pass the pipeline go to production **automatically**, without a manual step.

`[EXPLANATION]`

| | Continuous delivery | Continuous deployment |
|---|---|---|
| Production release | Human approves (button, change ticket) | Automatic after tests pass |
| Software state | Always releasable | Always released |
| Requires | Strong automated tests | Very strong tests, monitoring and automatic rollback |
| Fits | Regulated or high-risk systems, scheduled change windows | Low-risk web services, internal tools, frequent small releases |

**Worked example (L4 analysis)** `[ILLUSTRATIVE]`

A bank's internal analytics dashboard and its core payments switch both have CI. For the dashboard, continuous deployment is reasonable: low risk, fast feedback, easy rollback. For the payments switch, continuous delivery fits better: the build is always release-ready, but a release goes live only after change-management approval in a planned window. Both rely on the same automated pipeline; only the final gate differs.

**Common mistakes**
- Using "CD" without saying which: the gate is the difference.
- Thinking continuous delivery means releasing to customers on every commit.

**Exam takeaways**
- Delivery = always releasable, manual approval to production; deployment = automatic release (SRC-081).
- Regulated, high-risk systems usually keep the approval gate.

---

### Lesson 3.3 · S4.C.3.03 · CI/CD pipeline stages and tool awareness (Jenkins, GitHub Actions, GitLab CI) · `IMPLIED` · P2 · max L2

**Learning objectives**
- List typical pipeline stages in order.
- Recognise common CI/CD tools and their basic vocabulary.

**Concept**

`[FACT · SRC-658]` GitHub Actions is "a continuous integration and continuous delivery (CI/CD) platform" to "automate your build, test, and deployment pipeline". "A workflow is a configurable automated process that will run one or more jobs"; "an event is a specific activity in a repository that triggers a workflow run"; "a job is a set of steps in a workflow that is executed on the same runner"; "a runner is a server that runs your workflows when they're triggered". `[VERSIONED as of 2026-12-05]`

`[FACT · SRC-659]` Jenkins Pipeline is "a suite of plugins which supports implementing and integrating continuous delivery pipelines into Jenkins"; its definition is written in a text file called a Jenkinsfile, and a stage is "a conceptually distinct subset of tasks performed through the entire Pipeline", for example "Build", "Test" and "Deploy". `[VERSIONED as of 2026-12-05]`

`[EXPLANATION]` Typical stages:

| Stage | What happens |
|---|---|
| Source / trigger | A commit or merge request starts the pipeline |
| Build | Compile or install dependencies; build the container image |
| Test | Unit tests, then integration and API tests; static checks |
| Package / publish | Tag and push the image or artefact to a registry |
| Deploy to staging | Deploy to a test environment; smoke and regression tests |
| Approve (delivery only) | Human or change-board approval |
| Deploy to production | Using a deployment strategy (Lesson 3.4) |
| Monitor | Watch errors and latency; roll back if needed |

`[EXPLANATION]` Tools: **Jenkins** (self-hosted automation server, pipelines in a Jenkinsfile), **GitHub Actions** (workflows in YAML files in the repository, run on runners), **GitLab CI/CD** (pipelines defined in a `.gitlab-ci.yml` file in the repository). All express the same idea: pipeline-as-code, versioned with the application. (GitLab CI is described from general knowledge; its documentation was not read for this module.) `[FLAG]`

**Common mistakes**
- Deploying before tests, or building different artefacts for staging and production: build once, promote the same artefact.

**Exam takeaways**
- Source → build → test → package → staging → (approve) → production → monitor.
- Jenkins (Jenkinsfile, stages), GitHub Actions (workflow, event, job, step, runner), GitLab CI (pipeline file) (SRC-658, SRC-659).

---

### Lesson 3.4 · S4.C.3.04 · Deployment strategies: rolling, blue-green, canary; rollback (named in Manager syllabus) · `IMPLIED` · P2 · max L4

**Learning objectives**
- Distinguish rolling, blue-green and canary deployments.
- Choose a strategy and rollback plan for a scenario.

**Concept**

`[DESIGN]` The package notes these strategies are also named in the Manager syllabus; it classifies the topic OFFICIAL_IMPLIED for DM, so it is a normal lesson.

`[FACT · SRC-652]` Kubernetes rolling update: a new ReplicaSet is scaled up gradually while the old one is scaled down, "ensuring Pods are replaced at a controlled rate"; you can roll back to an earlier revision.

`[FACT · SRC-656]` Blue-green deployment (Fowler, 2010) uses "two production environments, as identical as possible"; after final testing in the idle one, "you switch the router so that all incoming requests go to the green environment"; "if anything goes wrong you switch the router back to your blue environment."

`[FACT · SRC-657]` Canary release (Danilo Sato, martinfowler.com, 2014): deploy the new version to part of the infrastructure, route a few selected users to it ("a simple strategy is to use a random sample"), and by "slowly ramping up the load, you can monitor and capture metrics about how the new version impacts the production environment"; "the rollback strategy is simply to reroute users back to the old version."

`[EXPLANATION]`

| Strategy | How | Rollback | Cost / trade-off | Fits |
|---|---|---|---|---|
| Rolling | Replace instances a few at a time | Roll forward or back gradually (redeploy previous version) | No extra environment; old and new run together briefly | Routine updates of stateless services |
| Blue-green | Full second environment; switch all traffic at once | Switch router back: very fast | Double infrastructure during release | Releases needing instant rollback |
| Canary | Small % of users first, then increase | Reroute canary users back | Needs traffic splitting and good metrics | Risky changes; measure real impact first |

`[EXPLANATION]` Database changes complicate every strategy: the old and new versions may need to work with the same schema during the switch, so schema changes are made backward-compatible.

**Worked example (L4 analysis)** `[ILLUSTRATIVE]`

A new fraud-scoring model changes how transactions are flagged. A blue-green switch would expose all customers at once; a rolling update would also reach everyone within minutes. A **canary** is the best fit: route 2% of traffic to the new version, compare false-positive rates and latency with the old version, increase to 10%, 50% and 100% if the metrics hold, and route back at once if complaints rise.

**Common mistakes**
- Confusing blue-green (all traffic switched at once) with canary (a small share first).
- Planning a release without a tested rollback.

**Exam takeaways**
- Rolling = gradual replacement; blue-green = two environments, switch the router, switch back to roll back; canary = small subset first, monitor, ramp up (SRC-652, SRC-656, SRC-657).

> **Optional · Manager syllabus · S4.C.3.05 · Shift-left security in pipelines (SAST, DAST, dependency scanning) - named only in Manager syllabus** · `OPTIONAL · MANAGER SYLLABUS` · P4 · recognition only (max L2)
>
> This topic is named only in the **Manager** syllabus (classified MANAGER_ADJACENT in the package). It is **not required for DM readiness**, carries no DM practice questions, and is excluded from the readiness score.
>
> `[EXPLANATION]` **Shift-left security** adds security checks early in the pipeline instead of only before release. **SAST** (static application security testing) scans source code without running it. **DAST** (dynamic application security testing) probes the running application from outside, as an attacker would. **Dependency (software composition) scanning** checks third-party libraries for known vulnerabilities. Container-image scanning and secret scanning are related checks. Recognition-level takeaway: SAST = code at rest; DAST = running app; dependency scanning = libraries.

---

### Unit 3 comparisons

| Pair | A | B | Quick test |
|---|---|---|---|
| CI vs CD | Integrate and test every change | Keep releasable / release automatically | Is it about merging or releasing? |
| Continuous delivery vs deployment | Manual production approval | Automatic production release | Is there a human gate? |
| Rolling vs blue-green | Gradual replacement in place | Two environments, instant switch | One environment or two? |
| Blue-green vs canary | All users switched at once | Small share first | How many users see it first? |
| Workflow vs job (GitHub Actions) | Whole automated process | Set of steps on one runner | Whole process or one part? |

### Unit 3 misconceptions checklist

- [ ] "CI means having Jenkins." It means frequent integration with automated verification.
- [ ] "Continuous delivery releases every commit to customers." That is continuous deployment.
- [ ] "Blue-green sends a small percentage first." That is canary.
- [ ] "Rollback can be planned after release." Test it beforehand.

### Banking applications `[ILLUSTRATIVE]`

- Every change to a digital-banking service built and tested automatically; broken builds fixed the same day.
- Continuous delivery with change-board approval for core systems; continuous deployment for low-risk internal tools.
- Canary releases for new fraud and credit models; blue-green for the internet-banking front end during a night window.

### Unit 3 revision summary

1. CI: frequent mainline merges, self-testing builds, fix broken builds immediately, fast builds (SRC-655, SRC-264).
2. Continuous delivery (manual gate) vs continuous deployment (automatic) (SRC-081).
3. Pipeline stages; Jenkins, GitHub Actions, GitLab CI (SRC-659, SRC-658).
4. Rolling, blue-green, canary; rollback (SRC-652, SRC-656, SRC-657).
5. Optional (Manager): shift-left security (SAST, DAST, dependency scanning).

---

## Unit 4. Availability, scalability, observability, backup, recovery and production-support fundamentals (S4.C.4)

**Official bullet (verbatim, SRC-001):** "Availability, scalability, observability, backup, recovery and production-support fundamentals"

### Unit learning objectives

By the end of this unit you should be able to:

1. Compute allowed downtime from an availability target and remove single points of failure.
2. Choose vertical or horizontal scaling and design stateless services.
3. Use metrics, logs and traces, and monitor LLM services for tokens, latency and cost.
4. Compare full, incremental and differential backups and apply the 3-2-1 rule.
5. Set RPO and RTO and choose a disaster-recovery site or strategy.
6. Run incidents, root-cause analysis, runbooks and change management.

### The big picture

`[EXPLANATION]` Running a system in production is about keeping promises to customers. Availability says how often it works; scalability keeps it working as load grows; observability tells you what is happening inside; backup and recovery bring it back after loss or disaster; production support handles the incidents and changes in between.

---

### Lesson 4.1 · S4.C.4.01 · Availability: SLA/SLO, 'nines', redundancy, failover, load balancing, single point of failure · `EXPLICIT` · P1 · max L3

**Learning objectives**
- Convert availability "nines" into allowed downtime.
- Design redundancy and failover that remove single points of failure.

**Concept**

`[FACT · SRC-462]` An SLI is a quantitative measure of service level; an SLO is a target value for an SLI; an SLA is a contract with consequences if the objectives are missed.

`[FACT · SRC-662]` Google's SRE book: availability is traditionally calculated from the proportion of system uptime, or for request-based services as the proportion of successful requests; "a system with an availability target of 99.99% can be down for up to 52.56 minutes in a year." The **error budget** is the allowed unreliability (for a 99.999% SLO, 0.001%) and "provides a clear, objective metric that determines how unreliable the service is allowed to be."

`[DERIVED]` Allowed downtime per year (365 days = 525,600 minutes):

| Availability | Downtime per year | Downtime per 30-day month |
|---|---|---|
| 99% ("two nines") | 3.65 days (87.6 h) | 7.2 h |
| 99.9% ("three nines") | 8.76 h | 43.2 min |
| 99.95% | 4.38 h | 21.6 min |
| 99.99% ("four nines") | 52.56 min | 4.32 min |
| 99.999% ("five nines") | 5.26 min | 26 s |

`[EXPLANATION]`
- **Single point of failure (SPOF):** one component whose failure stops the whole service (one database server, one network link, one load balancer).
- **Redundancy:** extra copies so one can fail without an outage (multiple app servers, replicated databases, two network links, multiple availability zones).
- **Failover:** automatic or manual switch from a failed component to a standby.
- **Load balancing:** spreads requests across healthy instances and stops sending to failed ones (health checks). The load balancer itself must be redundant, or it becomes the SPOF.
- **Serial dependencies multiply:** if a request needs two components each 99.9% available, the combined availability is about 99.9% × 99.9% ≈ 99.8% `[DERIVED]`. Redundant parallel copies raise availability.

**Worked example (L3 application, DERIVED)** `[ILLUSTRATIVE]`

An SLA promises 99.95% monthly availability for internet banking. In a 30-day month that allows 21.6 minutes of downtime. A 30-minute database outage breaches it. Fix the SPOF: a replicated standby database with automatic failover, app servers behind a redundant load balancer, and spread across two availability zones.

**Common mistakes**
- Using 99.9% and 99.99% loosely: each extra nine cuts allowed downtime tenfold.
- Adding app servers but keeping one database: the database remains a SPOF.

**Exam takeaways**
- SLI measures, SLO targets, SLA contracts (SRC-462).
- 99.99% ≈ 52.56 min/year (SRC-662); 99.9% ≈ 8.76 h/year (DERIVED).
- Remove SPOFs with redundancy, failover and redundant load balancing.

---

### Lesson 4.2 · S4.C.4.02 · Scalability: vertical vs horizontal, auto-scaling, stateless services · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Distinguish vertical and horizontal scaling and their limits.
- Explain why horizontal scaling needs stateless services.

**Concept**

`[FACT · SRC-672]` Microsoft Azure Well-Architected guidance: **vertical scaling** "adds compute capacity to existing resources", for example "upgrading to a larger server or instance size"; **horizontal scaling** "adds instances of a given type of resource" to "distribute the workload across multiple servers"; **autoscale** "automatically adjusts the capacity limits of a service based on predefined configurations". Applications should be "stateless where possible"; for stateful applications, "use a state store that's external to your server."

`[FACT · SRC-654]` In Kubernetes, horizontal scaling means deploying more Pods for more load; vertical scaling means giving running Pods more memory or CPU.

`[EXPLANATION]`

| | Vertical (scale up) | Horizontal (scale out) |
|---|---|---|
| How | Bigger machine | More machines/instances |
| Limit | Largest available machine; often needs restart | Practically much higher |
| Availability | Still one machine (SPOF) | Many instances add redundancy |
| Needs | Little code change | Stateless design, load balancer, shared state store |
| Typical | Relational database primary, legacy apps | Web and API tiers, microservices |

`[EXPLANATION]` **Why stateless matters:** if a server keeps the user's session in its memory, the next request must return to that same server, and losing the server loses the session. Keeping session and state in a shared store (cache or database) lets any instance serve any request, so instances can be added, removed or replaced freely.

**Worked example (L4 analysis)** `[ILLUSTRATIVE]`

A loan-application portal stores in-progress forms in each server's memory. During a marketing campaign, the team adds servers, but customers lose half-filled forms when the load balancer sends them to a different server, and scaling in deletes sessions. Fix: move session state to a shared cache or database, make the web tier stateless, then enable auto-scaling on CPU and request rate.

**Common mistakes**
- Assuming auto-scaling works for any application: stateful servers break it.
- Thinking vertical scaling improves availability.

**Exam takeaways**
- Vertical = bigger resource; horizontal = more instances; autoscale adjusts capacity automatically (SRC-672).
- Stateless services with external state enable horizontal scaling (SRC-672, SRC-654).

---

### Lesson 4.3 · S4.C.4.03 · Observability: metrics, logs, traces; OpenTelemetry; LLM observability (tokens, latency, cost) · `EXPLICIT` · P1 · max L4

**Learning objectives**
- Distinguish metrics, logs and traces and when each helps.
- Describe what to observe in an LLM-backed service.

**Concept**

`[FACT · SRC-660]` OpenTelemetry: "The purpose of OpenTelemetry is to collect, process, and export signals." Signals: **traces** ("the path of a request through your application"), **metrics** ("a measurement captured at runtime"), **logs** ("a recording of an event"), and **baggage** ("contextual information that is passed between signals"). `[VERSIONED as of 2026-12-05]`

`[FACT · SRC-344]` Google's SRE book names four golden signals for monitoring user-facing systems: latency, traffic, errors and saturation.

`[FACT · SRC-661]` OpenTelemetry maintains semantic conventions for generative AI, "including spans, metrics, and events for GenAI clients" and provider-specific conventions; the repository did not state a stable maturity level when read. `[VERSIONED as of 2026-12-05]` `[FLAG: still evolving]`

`[FACT · SRC-107]` Anthropic's glossary (provider documentation) defines latency and time to first token (TTFT) for model responses. `[FACT · SRC-112]` OpenAI's API (provider-specific) returns a usage object with token counts for each request.

`[EXPLANATION]`

| Signal | Answers | Example |
|---|---|---|
| Metrics | "How much / how often?" over time; cheap to store; good for alerts and dashboards | Requests per second, p99 latency, error rate, CPU |
| Logs | "What exactly happened in this event?" | "Payment 8f2c rejected: insufficient balance" with timestamp and request ID |
| Traces | "Where did this request spend its time across services?" | Mobile app → API gateway → account service → database: 1.8 s, of which 1.5 s in the database |

`[EXPLANATION]` **Monitoring** tells you *that* something is wrong (alerts on known metrics); **observability** is the ability to ask new questions and find out *why*, using all three signals linked by shared IDs. OpenTelemetry is a vendor-neutral standard and toolkit for producing these signals, so the bank can change monitoring back ends without re-instrumenting code.

`[EXPLANATION]` **LLM observability** adds:
- **Tokens:** input and output tokens per request (they drive cost and context limits).
- **Latency:** total response time and time to first token for streaming.
- **Cost:** tokens × price per token, per feature, team or customer segment.
- **Quality and safety signals:** guardrail blocks, refusal rates, user feedback, evaluation scores.
- **Traces of the chain:** retrieval, model call, tool calls, each as a span.
- Logs of prompts and outputs **with PII masked** (M19).

**Worked example (L4 analysis)** `[ILLUSTRATIVE]`

A customer-service assistant's monthly model bill doubles while traffic is flat. Metrics show average input tokens per request rose from 1,800 to 4,200 after a release. Traces show the retrieval step now adds 12 chunks instead of 5. Fix the retrieval setting, add an alert on tokens per request and cost per day, and dashboard p95 latency and TTFT.

**Common mistakes**
- Relying on logs alone to find slow cross-service requests: use traces.
- Monitoring only CPU for LLM services: tokens, latency and cost matter most.

**Exam takeaways**
- Metrics (numbers over time), logs (events), traces (request path) (SRC-660).
- Golden signals: latency, traffic, errors, saturation (SRC-344).
- OpenTelemetry = vendor-neutral signals; GenAI conventions evolving (SRC-660, SRC-661).
- LLM observability: tokens, latency/TTFT, cost, quality and safety, with PII masked.

---

### Lesson 4.4 · S4.C.4.04 · Backup: full, incremental, differential; 3-2-1 rule · `EXPLICIT` · P1 · max L3

**Learning objectives**
- Compare full, incremental and differential backups on backup time, storage and restore steps.
- Apply the 3-2-1 rule.

**Concept**

`[FACT · SRC-665]` Microsoft SQL Server documentation: "A differential backup is based on the most recent, previous full data backup. A differential backup captures only the data that has changed since that full backup." To restore, restore the base full backup and then "only the most recent differential backup".

`[FACT · SRC-666]` Red Hat documentation: incremental backups back up only files modified since the last backup and "are used in conjunction with a regularly-occurring full backup" (for example weekly full, daily incremental); to restore a complete file system, "it is necessary to restore the last full backup and every subsequent incremental backup."

`[FACT · SRC-664]` Veeam describes the **3-2-1 rule**: keep three copies of data, on two different types of media, with at least one copy off-site; its own extension 3-2-1-1-0 adds one immutable copy and zero recovery errors. `[VERSIONED as of 2026-12-05]`

`[EXPLANATION]`

| Type | What it copies | Backup time and size | Restore needs |
|---|---|---|---|
| Full | Everything | Slowest, largest | That one backup |
| Incremental | Changes since the **last backup of any type** | Fastest, smallest | Last full + **every** incremental since |
| Differential | Changes since the **last full** backup | Grows each day until next full | Last full + **latest** differential only |

**Worked example (L3 application)** `[ILLUSTRATIVE]`

Full backup on Sunday; failure on Thursday morning.
- With daily **incrementals** (Mon, Tue, Wed): restore Sunday full + Mon + Tue + Wed = **4** backup sets.
- With daily **differentials**: restore Sunday full + Wednesday differential = **2** backup sets.

`[EXPLANATION]` The 3-2-1 rule protects against different failures: the second medium against media failure, the off-site copy against site disasters. An **immutable** or offline copy also protects against ransomware that encrypts or deletes reachable backups. A backup is only proven by a **successful test restore**.

**Common mistakes**
- Swapping incremental and differential.
- Keeping all copies in the same data centre or on the same storage system.
- Never testing restores.

**Exam takeaways**
- Incremental = since last backup; restore full + all incrementals (SRC-666).
- Differential = since last full; restore full + latest differential (SRC-665).
- 3-2-1 = three copies, two media, one off-site (SRC-664).

---

### Lesson 4.5 · S4.C.4.05 · Recovery: RPO vs RTO, disaster recovery sites (hot/warm/cold), DR drills · `EXPLICIT` · P1 · max L4 · banking context

**Learning objectives**
- Distinguish RPO from RTO and derive them from business needs.
- Choose a DR site or strategy and plan DR drills.

**Concept**

`[FACT · SRC-669]` NIST SP 800-34 Rev. 1: **RTO** "defines the maximum amount of time that a system resource can remain unavailable before there is an unacceptable impact on other system resources, supported mission/business processes, and the MTD"; **RPO** "represents the point in time, prior to a disruption or system outage, to which mission/business process data can be recovered (given the most recent backup copy of the data) after an outage"; **MTD** is the total outage time the owner is willing to accept. Alternate sites: **cold sites** have "adequate space and infrastructure"; **warm sites** are "partially equipped office spaces that contain some or all of the system hardware, software, telecommunications, and power sources"; **hot sites** are "configured with the necessary system hardware, supporting infrastructure, and support personnel"; **mirrored sites** are "fully redundant facilities with automated real-time information mirroring."

`[FACT · SRC-082]` AWS's disaster-recovery whitepaper defines RTO as the maximum acceptable delay between interruption and restoration of service, and RPO as the maximum acceptable time since the last data recovery point (the data loss window).

`[FACT · SRC-663]` AWS describes four cloud DR strategies (provider example): **backup and restore** (lowest cost and complexity, longest recovery), **pilot light** (data replicated and core infrastructure provisioned, application servers "switched off" until failover), **warm standby** ("a scaled down, but fully functional, copy of your production environment" always on), and **multi-site active/active** (serving from several regions; "the most complex and costly approach"). Moving from backup-and-restore to active/active shortens RTO and RPO and raises cost. `[VERSIONED as of 2026-12-05]`

`[EXPLANATION]`
- **RPO** = how much data you can afford to lose, measured back in time from the failure (driven by backup or replication frequency).
- **RTO** = how long you can afford to be down (driven by DR site readiness and procedures).

| DR site | Readiness | RTO | Cost |
|---|---|---|---|
| Cold | Space, power, network only; install systems after disaster | Days to weeks | Lowest |
| Warm | Some hardware and software; data restored or partly replicated | Hours to a day | Medium |
| Hot | Fully equipped, staff, data replicated | Minutes to hours | High |
| Mirrored / active-active | Running in parallel with real-time mirroring | Near zero | Highest |

`[EXPLANATION]` **DR drills** regularly switch real workloads (or a realistic test) to the DR site and back, measuring actual RTO and RPO against targets. An untested DR plan is an assumption, not a capability. Regulators expect banks to test DR arrangements for critical systems.

**Worked example (L4 analysis, DERIVED)** `[ILLUSTRATIVE]`

Backups of a loan system run every 4 hours; the last finished at 08:00. The system fails at 11:30 and is restored at 15:30. Data loss = 3.5 hours (actual RPO achieved); downtime = 4 hours (actual RTO achieved). If the business requires RPO ≤ 15 minutes and RTO ≤ 1 hour, it needs continuous replication (not 4-hourly backups) and a hot or warm-standby site, plus drills to prove both.

**Common mistakes**
- Swapping RPO (data loss) and RTO (downtime).
- Believing frequent backups improve RTO: they improve RPO; RTO depends on recovery readiness.
- Skipping DR drills.

**Exam takeaways**
- RPO = acceptable data-loss window; RTO = acceptable downtime (SRC-669, SRC-082).
- Cold → warm → hot → mirrored: faster recovery, higher cost (SRC-669); cloud strategies backup-restore → pilot light → warm standby → active/active (SRC-663).
- Drill regularly and measure achieved RTO/RPO.

---

### Lesson 4.6 · S4.C.4.06 · Production support: incident management, severity levels, root-cause analysis, runbooks, change management · `EXPLICIT` · P1 · max L2 · banking context

**Learning objectives**
- Describe incident management, severity levels and roles.
- Distinguish incident response from root-cause analysis; explain runbooks and change management.

**Concept**

`[FACT · SRC-677]` Atlassian: incident management is the process used by development and IT operations teams "to respond to an unplanned event" and "restore the service to its operational state"; the process runs from detecting and logging, through categorising and prioritising by business impact, to responding (diagnosis, escalation, communication) and closing after the reporter confirms the fix.

`[FACT · SRC-674]` "Incident severity levels are a measurement of the impact an incident has on the business"; an example scale runs from SEV 1 ("a critical incident with very high impact") to SEV 3 ("a minor incident with low impact"), and "not all organizations handle them the same way."

`[FACT · SRC-667]` Google's SRE book separates incident roles: the **incident commander** "holds the high-level state about the incident"; **operations** "should be the only group modifying the system during an incident"; **communication** is "the public face of the incident response task force"; **planning** handles longer-term issues. It advises declaring an incident early, keeping a living incident document and making clear handoffs.

`[FACT · SRC-668]` A **postmortem** is "a written record of an incident, its impact, the actions taken to mitigate or resolve it", its root causes and follow-up actions; it is **blameless**, avoiding "indicting any individual or team".

`[FACT · SRC-676]` PagerDuty: "A runbook is a detailed 'how-to' guide for completing a commonly repeated task or procedure"; runbooks may be manual, semi-automated or fully automated; a playbook covers the overall response to larger events, while runbooks outline individual tasks.

`[FACT · SRC-675]` Atlassian change types: **standard** changes are "low-risk, commonly repeated, and pre-approved"; **normal** changes have no pre-approved process and some "may require risk assessment and approval from a change advisory board"; **emergency** changes "arise from an unexpected error or threat and need to be addressed immediately".

`[EXPLANATION]`

| Practice | Purpose | Timing |
|---|---|---|
| Incident management | Restore service fast (workaround allowed) | During the outage |
| Root-cause analysis / postmortem | Find why it happened and prevent recurrence (blameless) | After service is restored |
| Runbook | Step-by-step procedure for known tasks and alerts | Before, written in advance; used during |
| Change management | Assess, approve and schedule changes to reduce change-caused incidents | Before each change |

`[EXPLANATION]` Severity here measures **business impact of the incident** (all customers unable to transfer funds = SEV 1). It is related to, but not the same as, defect severity in testing (M20). Techniques for root-cause analysis include the "5 whys" and timelines of events. Many incidents are caused by changes, so change records and rollback plans link the two practices.

**Common mistakes**
- Delaying service restoration to find the root cause.
- Blaming individuals in postmortems, which hides information.
- Treating an emergency change as exempt from recording.

**Exam takeaways**
- Incident management restores service; severity = business impact (SRC-677, SRC-674).
- Incident commander coordinates; operations alone changes the system (SRC-667).
- Blameless postmortem with root causes and follow-ups (SRC-668).
- Runbook = how-to for repeated tasks (SRC-676); standard / normal / emergency changes (SRC-675).

---

### Unit 4 comparisons

| Pair | A | B | Quick test |
|---|---|---|---|
| SLO vs SLA | Internal target | Contract with consequences | Is there a penalty? |
| Redundancy vs failover | Spare copies exist | Switch to the spare | Having or switching? |
| Vertical vs horizontal | Bigger machine | More machines | Size or count? |
| Metrics vs logs vs traces | Numbers over time | Event records | Request path |
| Incremental vs differential | Since last backup | Since last full | Restore: all incrementals or latest differential? |
| RPO vs RTO | Data loss window | Downtime limit | Lost data or lost time? |
| Warm vs hot site | Partly equipped | Fully equipped, ready | How fast can it take over? |
| Incident vs postmortem | Restore now | Learn and prevent | During or after? |
| Runbook vs playbook | One task | Whole response | Single task or big picture? |
| Standard vs emergency change | Pre-approved, routine | Immediate, unplanned | Planned or urgent? |

### Unit 4 misconceptions checklist

- [ ] "99.9% and 99.99% are about the same." Downtime differs tenfold.
- [ ] "More app servers removes all SPOFs." Check database, network and load balancer.
- [ ] "Auto-scaling works with in-memory sessions." Make services stateless.
- [ ] "Logs are enough for distributed systems." Use traces too.
- [ ] "Differential restore needs every differential." Only the latest.
- [ ] "Frequent backups reduce downtime." They reduce data loss (RPO).
- [ ] "Find the root cause before restoring service." Restore first.

### Banking applications `[ILLUSTRATIVE]`

- SLAs for internet and mobile banking expressed as monthly availability; redundant databases and load balancers across zones.
- Stateless digital channels auto-scaling for salary days; core databases scaled vertically with replicas.
- OpenTelemetry traces across mobile app, API gateway and core systems; LLM assistants monitored for tokens, cost, latency and guardrail blocks.
- Daily incrementals and weekly fulls with 3-2-1 copies, including an immutable copy; quarterly test restores.
- RPO/RTO targets per system tier; near-site and far-site DR; regular DR drills.
- Incident commander for SEV 1 outages, blameless postmortems, runbooks for common alerts, change advisory board for high-risk changes.

### Unit 4 revision summary

1. Availability: SLI/SLO/SLA, nines, SPOF, redundancy, failover, load balancing (SRC-462, SRC-662).
2. Scalability: vertical vs horizontal, autoscale, stateless (SRC-672, SRC-654).
3. Observability: metrics, logs, traces; golden signals; OpenTelemetry; LLM tokens, latency, cost (SRC-660, SRC-344, SRC-661, SRC-107, SRC-112).
4. Backup: full, incremental, differential; 3-2-1 (SRC-665, SRC-666, SRC-664).
5. Recovery: RPO, RTO, MTD; cold/warm/hot/mirrored; cloud DR strategies; drills (SRC-669, SRC-082, SRC-663).
6. Production support: incidents, severity, roles, postmortems, runbooks, change types (SRC-677, SRC-674, SRC-667, SRC-668, SRC-676, SRC-675).

---

## Module M21 final revision sheet (one page)

| Topic | Remember |
|---|---|
| NIST characteristics | On-demand self-service, broad network access, resource pooling, rapid elasticity, measured service |
| Deployment models | Private (one org, on or off premises), public, community, hybrid (bound together, cloud bursting) |
| Service models | IaaS (you manage OS), PaaS (you manage app), SaaS (you use app); data and access always yours |
| Banks and cloud | Accountability stays with the bank; data in India where required; RBI audit rights; concentration risk; exit plan |
| VM | Hypervisor, guest OS, image; runs OSs simultaneously |
| Container | Isolated process, shared kernel; image layers; registry; Dockerfile → build → run → push |
| VM vs container | Stronger isolation, heavier vs lighter, faster, portable |
| Kubernetes | Cluster (control plane + nodes), Pod, ReplicaSet, Deployment, Service, Ingress, Namespace, ConfigMap/Secret |
| K8s capabilities | Self-healing, rolling update + rollback, HPA (more Pods) |
| Hypervisors | Type 1 bare metal; Type 2 hosted; paravirtualisation = modified guest |
| CI | Merge daily, self-testing build, fix broken builds fast |
| CD | Delivery = manual gate; deployment = automatic |
| Pipeline | Source → build → test → package → staging → (approve) → prod → monitor |
| Strategies | Rolling (gradual), blue-green (switch router), canary (small % first) |
| Availability | 99.9% ≈ 8.76 h/yr; 99.99% ≈ 52.56 min/yr; remove SPOFs |
| Scalability | Vertical vs horizontal; stateless + external state |
| Observability | Metrics, logs, traces; golden signals; OpenTelemetry; LLM tokens/latency/cost |
| Backup | Incremental = since last backup; differential = since last full; 3-2-1 |
| Recovery | RPO = data loss; RTO = downtime; cold/warm/hot/mirrored; drills |
| Production support | Restore first; severity = impact; incident commander; blameless postmortem; runbooks; standard/normal/emergency changes |

## Sources cited in this module

All IDs resolve in `academic-handoff/source_register.csv` (including earlier study-course additions already merged) or, for SRC-637 and SRC-646 onward, in `m21_source_additions.csv` (pending merge). New sources were read through a web-fetch tool that returns an extract.

| ID | Source | Used for |
|---|---|---|
| SRC-001 | SBI advertisement CRPD/SCO/2026-27/31 | Bullet text, exam facts |
| SRC-022 | NIST SP 800-145, The NIST Definition of Cloud Computing | Lessons 1.1, 1.2, 1.3 |
| SRC-080 | Kubernetes documentation, Pods | Lesson 2.4 |
| SRC-081 | AWS, What is Continuous Delivery? | Lesson 3.2 |
| SRC-082 | AWS, Disaster Recovery whitepaper: business continuity plan (RTO/RPO) | Lesson 4.5 |
| SRC-107 | Anthropic, Glossary (provider documentation) | Lesson 4.3 |
| SRC-112 | OpenAI, Chat Completions API reference (provider-specific) | Lesson 4.3 |
| SRC-120 | RBI, Storage of Payment System Data (2018) | Lesson 1.4 |
| SRC-264 | Trunk Based Development: Introduction | Prerequisites, Lesson 3.1 |
| SRC-344 | Google SRE book, Chapter 6: Monitoring Distributed Systems | Lesson 4.3 |
| SRC-462 | Google SRE book, Chapter 4: Service Level Objectives | Prerequisites, Lesson 4.1 |
| SRC-637 | AWS, Shared Responsibility Model (provider-specific) | Lesson 1.3 |
| SRC-646 | Red Hat, What is a hypervisor? | Lessons 2.1, 2.6 |
| SRC-647 | Docker documentation, What is a container? | Lessons 2.2, 2.3 |
| SRC-648 | Docker documentation, Understanding the image layers | Lesson 2.2 |
| SRC-649 | Docker documentation, What is a registry? | Lesson 2.2 |
| SRC-650 | Kubernetes documentation, Overview | Unit 2 big picture, Lessons 2.3, 2.4, 2.5 |
| SRC-651 | Kubernetes documentation, Cluster components | Lesson 2.4 |
| SRC-652 | Kubernetes documentation, Deployments | Lessons 2.4, 2.5, 3.4 |
| SRC-653 | Kubernetes documentation, Service | Lesson 2.4 |
| SRC-654 | Kubernetes documentation, Horizontal Pod Autoscaling | Lessons 2.5, 4.2 |
| SRC-655 | Martin Fowler, Continuous Integration (2024 revision) | Lesson 3.1 |
| SRC-656 | Martin Fowler, BlueGreenDeployment | Lesson 3.4 |
| SRC-657 | Danilo Sato, CanaryRelease (martinfowler.com) | Lesson 3.4 |
| SRC-658 | GitHub Docs, Understanding GitHub Actions | Lesson 3.3 |
| SRC-659 | Jenkins User Handbook, Pipeline | Lesson 3.3 |
| SRC-660 | OpenTelemetry documentation, Signals | Lesson 4.3 |
| SRC-661 | OpenTelemetry, Semantic Conventions for Generative AI (repository) | Lesson 4.3 |
| SRC-662 | Google SRE book, Chapter 3: Embracing Risk | Lesson 4.1 |
| SRC-663 | AWS, Disaster Recovery whitepaper: DR options in the cloud | Lesson 4.5 |
| SRC-664 | Veeam, What is the 3-2-1 backup rule? | Lesson 4.4 |
| SRC-665 | Microsoft Learn, Differential backups (SQL Server) | Lesson 4.4 |
| SRC-666 | Red Hat Enterprise Linux 4 documentation, Incremental backups | Lesson 4.4 |
| SRC-667 | Google SRE book, Chapter 14: Managing Incidents | Lesson 4.6 |
| SRC-668 | Google SRE book, Chapter 15: Postmortem Culture | Lesson 4.6 |
| SRC-669 | NIST SP 800-34 Rev. 1, Contingency Planning Guide | Lesson 4.5 |
| SRC-670 | RBI, Master Direction on Outsourcing of IT Services (2023) | Lesson 1.4 |
| SRC-671 | AWS, What is AWS Lambda? (provider-specific) | Optional box S4.C.1.04 |
| SRC-672 | Microsoft Azure Well-Architected, Design for scaling | Lesson 4.2 |
| SRC-673 | Barham et al., Xen and the Art of Virtualization (SOSP 2003) | Lesson 2.6 |
| SRC-674 | Atlassian, Incident severity levels | Lesson 4.6 |
| SRC-675 | Atlassian, Types of change management | Lesson 4.6 |
| SRC-676 | PagerDuty, What is a runbook? | Lesson 4.6 |
| SRC-677 | Atlassian, IT incident management | Lesson 4.6 |
