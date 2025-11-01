"""
Sample Data Generator for Semantic Search Extension

This script generates sample browsing data so you can test the extension
immediately without having to browse for a week!
"""

import json
from datetime import datetime, timedelta
import random

# Sample page data
sample_pages = [
    {
        "title": "Introduction to Machine Learning - Comprehensive Guide",
        "url": "https://example.com/ml-guide",
        "content": "Machine learning is a subset of artificial intelligence that enables systems to learn and improve from experience. It focuses on developing algorithms that can access data and use it to learn for themselves. The process of learning begins with observations or data, such as examples, direct experience, or instruction. This comprehensive guide covers supervised learning, unsupervised learning, and reinforcement learning techniques.",
        "chunks": [
            {"text": "Machine learning is a subset of artificial intelligence that enables systems to learn and improve from experience.", "startIndex": 0},
            {"text": "It focuses on developing algorithms that can access data and use it to learn for themselves.", "startIndex": 20},
            {"text": "The process includes supervised learning, unsupervised learning, and reinforcement learning.", "startIndex": 40}
        ]
    },
    {
        "title": "Python Web Development with Django",
        "url": "https://example.com/django-tutorial",
        "content": "Django is a high-level Python web framework that encourages rapid development and clean, pragmatic design. Built by experienced developers, it takes care of much of the hassle of web development, so you can focus on writing your app without needing to reinvent the wheel. It's free and open source. This tutorial covers models, views, templates, and URL routing in Django.",
        "chunks": [
            {"text": "Django is a high-level Python web framework that encourages rapid development and clean design.", "startIndex": 0},
            {"text": "It takes care of much of the hassle of web development so you can focus on your app.", "startIndex": 20},
            {"text": "Tutorial covers models, views, templates, and URL routing in Django.", "startIndex": 40}
        ]
    },
    {
        "title": "React Hooks Complete Reference",
        "url": "https://example.com/react-hooks",
        "content": "React Hooks are functions that let you use state and other React features in functional components. The most commonly used hooks are useState and useEffect. useState lets you add state to functional components, while useEffect lets you perform side effects in function components. Hooks provide a more direct API to the React concepts you already know.",
        "chunks": [
            {"text": "React Hooks are functions that let you use state and other React features in functional components.", "startIndex": 0},
            {"text": "The most commonly used hooks are useState and useEffect for state and side effects.", "startIndex": 20},
            {"text": "Hooks provide a more direct API to the React concepts you already know.", "startIndex": 40}
        ]
    },
    {
        "title": "Understanding REST APIs",
        "url": "https://example.com/rest-api-guide",
        "content": "REST (Representational State Transfer) is an architectural style for designing networked applications. REST APIs use HTTP requests to perform CRUD operations (Create, Read, Update, Delete). RESTful services are stateless, cacheable, and use standard HTTP methods like GET, POST, PUT, and DELETE. Understanding REST is crucial for modern web development.",
        "chunks": [
            {"text": "REST is an architectural style for designing networked applications using HTTP.", "startIndex": 0},
            {"text": "REST APIs use HTTP requests to perform CRUD operations on resources.", "startIndex": 20},
            {"text": "RESTful services are stateless, cacheable, and use standard HTTP methods.", "startIndex": 40}
        ]
    },
    {
        "title": "Docker Containerization Guide",
        "url": "https://example.com/docker-tutorial",
        "content": "Docker is a platform for developing, shipping, and running applications in containers. Containers are lightweight, standalone packages that include everything needed to run an application. Docker makes it easy to create, deploy, and run applications using containers. This guide covers Dockerfile creation, image building, and container orchestration with Docker Compose.",
        "chunks": [
            {"text": "Docker is a platform for developing, shipping, and running applications in containers.", "startIndex": 0},
            {"text": "Containers are lightweight packages that include everything needed to run an application.", "startIndex": 20},
            {"text": "Guide covers Dockerfile creation, image building, and Docker Compose orchestration.", "startIndex": 40}
        ]
    },
    {
        "title": "Neural Networks Explained",
        "url": "https://example.com/neural-networks",
        "content": "Neural networks are computing systems inspired by biological neural networks. They consist of interconnected nodes (neurons) organized in layers. Deep learning uses neural networks with multiple hidden layers to learn hierarchical representations. Common architectures include CNNs for image processing and RNNs for sequential data. Training involves forward propagation and backpropagation.",
        "chunks": [
            {"text": "Neural networks are computing systems inspired by biological neural networks with interconnected nodes.", "startIndex": 0},
            {"text": "Deep learning uses neural networks with multiple hidden layers for hierarchical representations.", "startIndex": 20},
            {"text": "Common architectures include CNNs for images and RNNs for sequential data.", "startIndex": 40}
        ]
    },
    {
        "title": "Git Version Control Basics",
        "url": "https://example.com/git-basics",
        "content": "Git is a distributed version control system for tracking changes in source code. It allows multiple developers to work on the same project simultaneously. Key concepts include commits, branches, merging, and pull requests. Git provides features like branching, staging, and remote repositories. Understanding Git is essential for collaborative software development.",
        "chunks": [
            {"text": "Git is a distributed version control system for tracking changes in source code.", "startIndex": 0},
            {"text": "Key concepts include commits, branches, merging, and pull requests for collaboration.", "startIndex": 20},
            {"text": "Git provides branching, staging, and remote repositories for team development.", "startIndex": 40}
        ]
    },
    {
        "title": "TypeScript for JavaScript Developers",
        "url": "https://example.com/typescript-guide",
        "content": "TypeScript is a typed superset of JavaScript that compiles to plain JavaScript. It adds optional static typing, classes, and interfaces to JavaScript. TypeScript helps catch errors during development through type checking. It provides excellent IDE support with autocomplete and refactoring tools. Modern frameworks like Angular and Vue have first-class TypeScript support.",
        "chunks": [
            {"text": "TypeScript is a typed superset of JavaScript that compiles to plain JavaScript.", "startIndex": 0},
            {"text": "It adds optional static typing, classes, and interfaces to catch errors early.", "startIndex": 20},
            {"text": "Modern frameworks like Angular and Vue have first-class TypeScript support.", "startIndex": 40}
        ]
    },
    {
        "title": "Database Design Best Practices",
        "url": "https://example.com/database-design",
        "content": "Database design involves creating a detailed data model of a database. Good design requires understanding normalization, indexing, and relationships. Normalization reduces redundancy and improves data integrity. Indexes improve query performance but add overhead to writes. Choose between SQL and NoSQL based on your data structure and query patterns.",
        "chunks": [
            {"text": "Database design involves creating a detailed data model with proper structure.", "startIndex": 0},
            {"text": "Normalization reduces redundancy and improves data integrity in relational databases.", "startIndex": 20},
            {"text": "Choose between SQL and NoSQL based on data structure and query patterns.", "startIndex": 40}
        ]
    },
    {
        "title": "Kubernetes Orchestration Tutorial",
        "url": "https://example.com/kubernetes-tutorial",
        "content": "Kubernetes is an open-source container orchestration platform. It automates deployment, scaling, and management of containerized applications. Key concepts include Pods, Services, Deployments, and ConfigMaps. Kubernetes provides self-healing, load balancing, and automatic rollouts. It's the de facto standard for container orchestration in production environments.",
        "chunks": [
            {"text": "Kubernetes is an open-source container orchestration platform for automated deployment.", "startIndex": 0},
            {"text": "Key concepts include Pods, Services, Deployments, and ConfigMaps for configuration.", "startIndex": 20},
            {"text": "Kubernetes provides self-healing, load balancing, and automatic rollouts.", "startIndex": 40}
        ]
    },
    {
        "title": "Responsive Web Design Principles",
        "url": "https://example.com/responsive-design",
        "content": "Responsive web design ensures websites work well on all devices. It uses flexible layouts, images, and CSS media queries. Mobile-first design starts with mobile layouts and scales up. Breakpoints define where layout changes occur. Modern CSS features like Flexbox and Grid make responsive design easier.",
        "chunks": [
            {"text": "Responsive web design ensures websites work well on all devices and screen sizes.", "startIndex": 0},
            {"text": "It uses flexible layouts, images, and CSS media queries for adaptation.", "startIndex": 20},
            {"text": "Modern CSS features like Flexbox and Grid make responsive design easier.", "startIndex": 40}
        ]
    },
    {
        "title": "GraphQL Query Language Guide",
        "url": "https://example.com/graphql-guide",
        "content": "GraphQL is a query language for APIs and a runtime for executing those queries. Unlike REST, clients can request exactly the data they need. GraphQL uses a type system to describe data. Queries specify the shape of the response. Mutations modify server-side data. Subscriptions enable real-time updates.",
        "chunks": [
            {"text": "GraphQL is a query language for APIs where clients request exactly the data they need.", "startIndex": 0},
            {"text": "It uses a type system to describe data and queries specify response shape.", "startIndex": 20},
            {"text": "Mutations modify data and subscriptions enable real-time updates.", "startIndex": 40}
        ]
    },
    {
        "title": "Microservices Architecture Patterns",
        "url": "https://example.com/microservices",
        "content": "Microservices architecture structures applications as collections of loosely coupled services. Each service is independently deployable and scalable. Services communicate through well-defined APIs. This approach enables faster development and easier scaling. Common patterns include API Gateway, Service Discovery, and Circuit Breaker.",
        "chunks": [
            {"text": "Microservices architecture structures applications as collections of loosely coupled services.", "startIndex": 0},
            {"text": "Each service is independently deployable and scalable with well-defined APIs.", "startIndex": 20},
            {"text": "Common patterns include API Gateway, Service Discovery, and Circuit Breaker.", "startIndex": 40}
        ]
    },
    {
        "title": "AWS Cloud Services Overview",
        "url": "https://example.com/aws-overview",
        "content": "Amazon Web Services (AWS) provides on-demand cloud computing platforms. Core services include EC2 for compute, S3 for storage, and RDS for databases. AWS offers scalability, reliability, and pay-as-you-go pricing. Lambda enables serverless computing. CloudFormation provides infrastructure as code.",
        "chunks": [
            {"text": "Amazon Web Services provides on-demand cloud computing platforms and services.", "startIndex": 0},
            {"text": "Core services include EC2 for compute, S3 for storage, and RDS for databases.", "startIndex": 20},
            {"text": "Lambda enables serverless computing and CloudFormation provides infrastructure as code.", "startIndex": 40}
        ]
    },
    {
        "title": "Agile Software Development Methodology",
        "url": "https://example.com/agile-methodology",
        "content": "Agile is an iterative approach to software development. It emphasizes collaboration, customer feedback, and small rapid releases. Scrum and Kanban are popular Agile frameworks. Sprints are time-boxed iterations. Daily standups keep teams synchronized. Retrospectives drive continuous improvement.",
        "chunks": [
            {"text": "Agile is an iterative approach emphasizing collaboration and customer feedback.", "startIndex": 0},
            {"text": "Scrum and Kanban are popular frameworks with sprints and time-boxed iterations.", "startIndex": 20},
            {"text": "Daily standups keep teams synchronized and retrospectives drive improvement.", "startIndex": 40}
        ]
    }
]

def generate_sample_data(num_pages=15):
    """Generate sample browsing data"""
    
    # Use all sample pages or repeat if needed
    pages = []
    base_date = datetime.now()
    
    for i in range(num_pages):
        page_idx = i % len(sample_pages)
        page = sample_pages[page_idx].copy()
        
        # Add timestamp (spread over last 30 days)
        days_ago = random.randint(0, 30)
        timestamp = base_date - timedelta(days=days_ago)
        page['timestamp'] = timestamp.isoformat()
        
        pages.append(page)
    
    # Create export data structure
    export_data = {
        'pages': pages,
        'totalPages': len(pages),
        'exportDate': datetime.now().isoformat()
    }
    
    return export_data

if __name__ == "__main__":
    # Generate sample data
    sample_data = generate_sample_data(15)
    
    # Save to file
    filename = 'sample-browsing-data.json'
    with open(filename, 'w') as f:
        json.dump(sample_data, f, indent=2)
    
    print(f"✅ Generated {len(sample_data['pages'])} sample pages")
    print(f"📁 Saved to: {filename}")
    print(f"\n🎯 Next steps:")
    print(f"1. Upload this file to the Colab notebook")
    print(f"2. Generate the FAISS index")
    print(f"3. Load the index in your extension")
    print(f"4. Try searching for 'machine learning', 'docker', 'react hooks', etc!")
