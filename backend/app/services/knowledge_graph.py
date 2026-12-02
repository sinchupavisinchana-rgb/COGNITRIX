
import re
import networkx as nx


def build_knowledge_graph(text: str, analysis: dict) -> dict:
    """Build a graph of concepts and their relationships."""

    graph = nx.Graph()

    concepts = analysis.get("concepts", [])

    # Add concept nodes
    for item in concepts:
        concept = item["concept"].strip().lower()

        if not concept:
            continue

        graph.add_node(
            concept,
            importance=item["importance"],
            category="concept"
        )

    # Split document into sentences
    sentences = re.split(r"(?<=[.!?])\s+", text)

    # Connect concepts that occur in the same sentence
    for sentence in sentences:
        sentence_lower = sentence.lower()

        matched = [
            item["concept"].strip().lower()
            for item in concepts
            if item["concept"].strip().lower() in sentence_lower
        ]

        matched = list(dict.fromkeys(matched))

        for i in range(len(matched)):
            for j in range(i + 1, len(matched)):
                source = matched[i]
                target = matched[j]

                if source != target:
                    if graph.has_edge(source, target):
                        graph[source][target]["weight"] += 1
                    else:
                        graph.add_edge(
                            source,
                            target,
                            relationship="co_occurs_with",
                            weight=1
                        )

    # Prepare JSON-compatible graph data
    nodes = [
        {
            "id": node,
            "label": node,
            "importance": data["importance"],
            "category": data["category"]
        }
        for node, data in graph.nodes(data=True)
    ]

    edges = [
        {
            "source": source,
            "target": target,
            "relationship": data["relationship"],
            "weight": data["weight"]
        }
        for source, target, data in graph.edges(data=True)
    ]

    return {
        "nodes": nodes,
        "edges": edges,
        "statistics": {
            "total_nodes": graph.number_of_nodes(),
            "total_relationships": graph.number_of_edges(),
            "is_connected": nx.is_connected(graph)
            if graph.number_of_nodes() > 0 else False
        },
        "status": "graph_generated"
    }
