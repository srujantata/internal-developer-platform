# Internal Developer Platform (IDP)

## Overview

The Internal Developer Platform (IDP) is a comprehensive suite of tools designed to empower developers with the necessary resources and processes to build, deploy, and maintain applications efficiently. By providing a unified interface for various DevOps services, IDP streamlines workflows, reduces manual intervention, and ensures consistent quality across projects.

## Key Components

### Software Catalog
The Software Catalog is a searchable repository of all software components available within the organization. It includes metadata about each component, such as its dependencies, documentation, and usage examples.

### TechDocs
TechDocs generates living documentation for your codebase. This documentation is automatically updated whenever changes are made to the code, ensuring that developers always have access to the most current information.

### Templates
IDP provides pre-defined templates for common application types (e.g., microservices, web applications). These templates include CI/CD pipelines, Kubernetes manifests, and other necessary configuration files, allowing developers to quickly scaffold new projects.

### Plugins
Custom plugins extend the functionality of IDP. Some examples include:
- **AWS Cost Explorer**: Provides real-time cost analysis for AWS resources.
- **EKS Cluster View**: Offers a visual representation of EKS clusters, making it easier to manage and monitor them.

## Integration with DevOps Platform

IDP integrates seamlessly with various DevOps tools within the platform, providing a unified view of all relevant information in one portal. Key integrations include:
- **Jenkins Pipelines**: Automated build and test processes.
- **ArgoCD Status**: Continuous delivery status for Kubernetes applications.
- **SonarQube Scores**: Code quality metrics.
- **Harbor Images**: Container image management.
- **AWS Costs**: Real-time cost analysis.

## Golden-Path Template

IDP includes a golden-path template that simplifies the process of scaffolding new microservices. With just one prompt, developers can generate a complete CI/CD pipeline, Kubernetes manifests, and pre-wired monitoring setup.

idp create-service --name my-microservice --type microservice

## Custom Plugins

### AWS Cost Explorer Plugin
The AWS Cost Explorer plugin provides detailed cost analysis for AWS resources. Developers can easily view and understand their spending patterns.

### EKS Cluster View Plugin
The EKS Cluster View plugin offers a visual representation of EKS clusters, making it easier to manage and monitor them.

## Who Uses IDP

IDP is designed for developers who need to build and deploy applications without the need for DevOps tickets. By providing self-service capabilities, IDP empowers developers to take ownership of their projects and streamline their workflows.

## Architecture Diagram

+-------------------+
|    Developer      |
+---------+---------+
          |
          v
+---------+---------+
|   IDP Portal  |
+---------+---------+
          |
          v
+---------+---------+
| Software Catalog|
+---------+---------+
          |
          v
+---------+---------+
| TechDocs        |
+---------+---------+
          |
          v
+---------+---------+
| Templates       |
+---------+---------+
          |
          v
+---------+---------+
| Plugins         |
+---------+---------+
          |
          v
+---------+---------+
| Jenkins Pipeline|
+---------+---------+
          |
          v
+---------+---------+
| ArgoCD Status   |
+---------+---------+
          |
          v
+---------+---------+
| SonarQube Scores|
+---------+---------+
          |
          v
+---------+---------+
| Harbor Images   |
+---------+---------+
          |
          v
+---------+---------+
| AWS Costs       |
+-------------------+

## Installation Commands

To install the IDP, follow these steps:

1. Clone the repository:
    ```bash
    git clone https://github.com/your-org/internal-developer-platform.git
    
2. Install dependencies:
    ```bash
    cd internal-developer-platform
    npm install
    
3. Start the server:
    ```bash
    npm start
    
## Skills Demonstrated

- DevSecOps best practices
- CI/CD pipeline automation
- Kubernetes orchestration
- Container image management
- Real-time cost analysis
- Visual representation of infrastructure

By leveraging the Internal Developer Platform, developers can focus on building innovative applications while ensuring that their workflows are efficient and secure.