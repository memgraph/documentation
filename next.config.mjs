import nextra from 'nextra'

const withNextra = nextra({
  theme: 'nextra-theme-docs',
  themeConfig: './theme.config.tsx',
  latex: true,
  search: {
    codeblocks: false
  },
  defaultShowCopyCode: true
})



export default withNextra({
	trailingSlash: false,
	basePath: '/docs',
  assetPrefix: '/docs',
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: '/preview/memgql/config',
        destination: '/memgraph-zero/memgql/reference#configuration-reference',
        permanent: true
      },
      {
        source: '/preview',
        destination: '/memgraph-zero',
        permanent: true
      },
      {
        source: '/memgraph-zero/memgql/schema-file',
        destination: '/memgraph-zero/memgql/catalog-file',
        permanent: true
      },
      {
        source: '/preview/:path*',
        destination: '/memgraph-zero/:path*',
        permanent: true
      },
      {
        source: '/cypher-manual/load-csv',
        destination: '/database/querying/clauses/load-csv',
        permanent: true
      },
      {
        source: '/memgraph/connect-devices/cli',
        destination: '/database/getting-started/cli',
        permanent: true
      },
      {
        source: '/best-practices',
        destination: '/database/deployment/best-practices',
        permanent: true
      },
      {
        source: '/ai-ecosystem/unstructured2graph',
        destination: '/database/ai-ecosystem/knowledge-graph-creation/unstructured2graph-agent',
        permanent: true
      },
      {
        source: '/ai-ecosystem/unstructured2graph.md',
        destination: '/database/ai-ecosystem/knowledge-graph-creation/unstructured2graph-agent.md',
        permanent: true
      },
      {
        source: '/ai-ecosystem/graph-rag/knowledge-retrieval',
        destination: '/database/ai-ecosystem/graph-rag',
        permanent: true
      },
      {
        source: '/ai-ecosystem/graph-rag/knowledge-retrieval.md',
        destination: '/database/ai-ecosystem/graph-rag.md',
        permanent: true
      },
      {
        source: '/sandbox',
        destination: '/database/getting-started/coding-with-ai/sandbox',
        permanent: true
      },
      {
        source: '/sandbox.md',
        destination: '/database/getting-started/coding-with-ai/sandbox.md',
        permanent: true
      },
      {
        source: '/getting-started/licensing',
        destination: '/database/getting-started/community-and-enterprise',
        permanent: true
      },
      {
        source: '/getting-started/licensing.md',
        destination: '/database/getting-started/community-and-enterprise.md',
        permanent: true
      },
      {
        source: '/getting-started/install-memgraph/debian',
        destination: '/database/getting-started/install-memgraph/linux',
        permanent: true
      },
      {
        source: '/getting-started/install-memgraph/debian.md',
        destination: '/database/getting-started/install-memgraph/linux.md',
        permanent: true
      },
      {
        source: '/getting-started/install-memgraph/ubuntu',
        destination: '/database/getting-started/install-memgraph/linux',
        permanent: true
      },
      {
        source: '/getting-started/install-memgraph/ubuntu.md',
        destination: '/database/getting-started/install-memgraph/linux.md',
        permanent: true
      },
      {
        source: '/getting-started/install-memgraph/centos',
        destination: '/database/getting-started/install-memgraph/linux',
        permanent: true
      },
      {
        source: '/getting-started/install-memgraph/centos.md',
        destination: '/database/getting-started/install-memgraph/linux.md',
        permanent: true
      },
      {
        source: '/getting-started/install-memgraph/fedora',
        destination: '/database/getting-started/install-memgraph/linux',
        permanent: true
      },
      {
        source: '/getting-started/install-memgraph/fedora.md',
        destination: '/database/getting-started/install-memgraph/linux.md',
        permanent: true
      },
      {
        source: '/getting-started/install-memgraph/rocky',
        destination: '/database/getting-started/install-memgraph/linux',
        permanent: true
      },
      {
        source: '/getting-started/install-memgraph/rocky.md',
        destination: '/database/getting-started/install-memgraph/linux.md',
        permanent: true
      },
      {
        source: '/getting-started/install-memgraph/redhat',
        destination: '/database/getting-started/install-memgraph/linux',
        permanent: true
      },
      {
        source: '/getting-started/install-memgraph/redhat.md',
        destination: '/database/getting-started/install-memgraph/linux.md',
        permanent: true
      },
      {
        source: '/ai-ecosystem/mcp',
        destination: '/database/ai-ecosystem/integrations/mcp',
        permanent: true
      },
      {
        source: '/ai-ecosystem/mcp.md',
        destination: '/database/ai-ecosystem/integrations/mcp.md',
        permanent: true
      },
      {
        source: '/ai-ecosystem/graph-rag/knowledge-graph-creation',
        destination: '/database/ai-ecosystem/knowledge-graph-creation',
        permanent: true
      },
      {
        source: '/ai-ecosystem/graph-rag/knowledge-graph-creation.md',
        destination: '/database/ai-ecosystem/knowledge-graph-creation.md',
        permanent: true
      },
      {
        source: '/ai-ecosystem/graph-rag/examples-and-demos',
        destination: '/database/ai-ecosystem/graph-rag#examples',
        permanent: true
      },
      {
        source: '/ai-ecosystem/graph-rag/examples-and-demos.md',
        destination: '/database/ai-ecosystem/graph-rag.md',
        permanent: true
      },
      {
        source: '/ai-ecosystem/use-cases',
        destination: '/database/ai-ecosystem',
        permanent: true
      },
      {
        source: '/ai-ecosystem/use-cases.md',
        destination: '/database/ai-ecosystem.md',
        permanent: true
      },
      {
        source: '/ai-ecosystem/use-cases/agentic-graphrag',
        destination: '/database/ai-ecosystem/graph-rag/agentic-graphrag',
        permanent: true
      },
      {
        source: '/ai-ecosystem/use-cases/agentic-graphrag.md',
        destination: '/database/ai-ecosystem/graph-rag/agentic-graphrag.md',
        permanent: true
      },
      {
        source: '/ai-ecosystem/use-cases/ai-memory',
        destination: '/database/ai-ecosystem/ai-memory',
        permanent: true
      },
      {
        source: '/ai-ecosystem/use-cases/ai-memory.md',
        destination: '/database/ai-ecosystem/ai-memory.md',
        permanent: true
      },
      {
        source: '/ai-ecosystem/use-cases/agentic-ai',
        destination: '/database/ai-ecosystem/agentic-ai',
        permanent: true
      },
      {
        source: '/ai-ecosystem/use-cases/agentic-ai.md',
        destination: '/database/ai-ecosystem/agentic-ai.md',
        permanent: true
      },
      {
        source: '/ai-ecosystem/agents',
        destination: '/database/ai-ecosystem/knowledge-graph-creation',
        permanent: true
      },
      {
        source: '/ai-ecosystem/agents/sql2graph-agent',
        destination: '/database/ai-ecosystem/knowledge-graph-creation/structured2graph',
        permanent: true
      },
      {
        source: '/ai-ecosystem/knowledge-graph-creation/sql2graph-agent',
        destination: '/database/ai-ecosystem/knowledge-graph-creation/structured2graph',
        permanent: true
      },
      {
        source: '/ai-ecosystem/agents/unstructured2graph-agent',
        destination: '/database/ai-ecosystem/knowledge-graph-creation/unstructured2graph-agent',
        permanent: true
      },
      {
        source: '/ai-ecosystem/graph-rag/prerequisites',
        destination: '/database/ai-ecosystem',
        permanent: true
      },
      {
        source: '/getting-started/coding-with-ai/skills',
        destination: '/database/getting-started/coding-with-ai/plugins',
        permanent: true
      },
      {
        source: '/getting-started/coding-with-ai/skills.md',
        destination: '/database/getting-started/coding-with-ai/plugins.md',
        permanent: true
      },
      {
        source: '/ai-ecosystem/skills',
        destination: '/database/getting-started/coding-with-ai/plugins',
        permanent: true
      },
      {
        source: '/ai-ecosystem/agents.md',
        destination: '/database/ai-ecosystem/knowledge-graph-creation.md',
        permanent: true
      },
      {
        source: '/ai-ecosystem/agents/sql2graph-agent.md',
        destination: '/database/ai-ecosystem/knowledge-graph-creation/structured2graph.md',
        permanent: true
      },
      {
        source: '/ai-ecosystem/knowledge-graph-creation/sql2graph-agent.md',
        destination: '/database/ai-ecosystem/knowledge-graph-creation/structured2graph.md',
        permanent: true
      },
      {
        source: '/ai-ecosystem/agents/unstructured2graph-agent.md',
        destination: '/database/ai-ecosystem/knowledge-graph-creation/unstructured2graph-agent.md',
        permanent: true
      },
      {
        source: '/ai-ecosystem/graph-rag/prerequisites.md',
        destination: '/database/ai-ecosystem.md',
        permanent: true
      },
      {
        source: '/ai-ecosystem/skills.md',
        destination: '/database/getting-started/coding-with-ai/plugins.md',
        permanent: true
      },
      {
        source: '/getting-started/build-memgraph-from-source',
        destination: '/database/getting-started/install-memgraph/build-from-source',
        permanent: true
      },
      {
        source: '/getting-started/build-memgraph-from-source.md',
        destination: '/database/getting-started/install-memgraph/build-from-source.md',
        permanent: true
      },
      {
        source: '/getting-started/packaging-memgraph',
        destination: '/database/getting-started/install-memgraph/packaging',
        permanent: true
      },
      {
        source: '/getting-started/packaging-memgraph.md',
        destination: '/database/getting-started/install-memgraph/packaging.md',
        permanent: true
      },
      {
        source: '/getting-started/first-steps-with-docker',
        destination: '/database/deployment/environments/docker',
        permanent: true
      },
      {
        source: '/getting-started/first-steps-with-docker.md',
        destination: '/database/deployment/environments/docker.md',
        permanent: true
      },
      {
        source: '/use-cases',
        destination: '/database/ai-ecosystem',
        permanent: true
      },
      {
        source: '/use-cases/agentic-graphrag',
        destination: '/database/ai-ecosystem/graph-rag/agentic-graphrag',
        permanent: true
      },
      {
        source: '/use-cases/ai-memory',
        destination: '/database/ai-ecosystem/ai-memory',
        permanent: true
      },
      {
        source: '/use-cases/agentic-ai',
        destination: '/database/ai-ecosystem/agentic-ai',
        permanent: true
      },
      {
        source: '/use-cases.md',
        destination: '/database/ai-ecosystem.md',
        permanent: true
      },
      {
        source: '/use-cases/agentic-graphrag.md',
        destination: '/database/ai-ecosystem/graph-rag/agentic-graphrag.md',
        permanent: true
      },
      {
        source: '/use-cases/ai-memory.md',
        destination: '/database/ai-ecosystem/ai-memory.md',
        permanent: true
      },
      {
        source: '/use-cases/agentic-ai.md',
        destination: '/database/ai-ecosystem/agentic-ai.md',
        permanent: true
      },
      {
        source: '/database-management/experimental-features',
        destination: '/database/querying/text-search',
        permanent: true
      },
      {
        source: '/getting-started/install-memgraph/amazon-linux',
        destination: '/database/getting-started/install-memgraph',
        permanent: true
      },
      {
        source: '/deployment/docker',
        destination: '/database/deployment/environments/docker',
        permanent: true
      },
      {
        source: '/deployment/linux',
        destination: '/database/deployment/environments/linux',
        permanent: true
      },
      {
        source: '/deployment/aws',
        destination: '/database/deployment/environments/aws',
        permanent: true
      },
      {
        source: '/deployment/gcp',
        destination: '/database/deployment/environments/gcp',
        permanent: true
      },
      {
        source: '/deployment/azure',
        destination: '/database/deployment/environments/azure',
        permanent: true
      },
      {
        source: '/cypher-manual/graph-algorithms',
        destination: '/database/advanced-algorithms',
        permanent: true
      },
      {
        source: '/mage',
        destination: '/database/advanced-algorithms',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/query-modules',
        destination: '/database/advanced-algorithms',
        permanent: true
      },
      {
        source: '/mage/algorithms',
        destination: '/database/advanced-algorithms/available-algorithms',
        permanent: true
      },
      {
        source: '/mage/query-modules/available-queries',
        destination: '/database/advanced-algorithms/available-algorithms',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/query-modules/available-query-modules',
        destination: '/database/advanced-algorithms/available-algorithms',
        permanent: true
      },
      {
        source: '/mage/algorithms/machine-learning-graph-analytics/graph-classification-algorithm',
        destination: '/database/advanced-algorithms',
        permanent: true
      },
      {
        source: '/mage/algorithms/traditional-graph-analytics/betweenness-centrality-algorithm',
        destination: '/database/advanced-algorithms/available-algorithms/betweenness_centrality',
        permanent: true
      },
      {
        source: '/mage/query-modules/cpp/betweenness-centrality',
        destination: '/database/advanced-algorithms/available-algorithms/betweenness_centrality',
        permanent: true
      },
      {
        source: '/mage/algorithms/dynamic-graph-analytics/betweenness-centrality-online-algorithm',
        destination: '/database/advanced-algorithms/available-algorithms/betweenness_centrality_online',
        permanent: true
      },
      {
        source: '/mage/query-modules/cpp/betweenness-centrality-online',
        destination: '/database/advanced-algorithms/available-algorithms/betweenness_centrality_online',
        permanent: true
      },
      {
        source: '/mage/algorithms/traditional-graph-analytics/biconnected-components-algorithm',
        destination: '/database/advanced-algorithms/available-algorithms/biconnected_components',
        permanent: true
      },
      {
        source: '/mage/query-modules/cpp/biconnected-components',
        destination: '/database/advanced-algorithms/available-algorithms/biconnected_components',
        permanent: true
      },
      {
        source: '/mage/algorithms/traditional-graph-analytics/bipartite-matching-algorithm',
        destination: '/database/advanced-algorithms/available-algorithms/bipartite_matching',
        permanent: true
      },
      {
        source: '/mage/query-modules/cpp/bipartite-matching',
        destination: '/database/advanced-algorithms/available-algorithms/bipartite_matching',
        permanent: true
      },
      {
        source: '/mage/algorithms/traditional-graph-analytics/bridges-algorithm',
        destination: '/database/advanced-algorithms/available-algorithms/bridges',
        permanent: true
      },
      {
        source: '/mage/query-modules/cpp/bridges',
        destination: '/database/advanced-algorithms/available-algorithms/bridges',
        permanent: true
      },
      {
        source: '/mage/query-modules/cpp/collections',
        destination: '/database/advanced-algorithms/available-algorithms/collections',
        permanent: true
      },
      {
        source: '/mage/algorithms/traditional-graph-analytics/community-detection-algorithm',
        destination: '/database/advanced-algorithms/available-algorithms/community_detection',
        permanent: true
      },
      {
        source: '/mage/query-modules/cpp/community-detection',
        destination: '/database/advanced-algorithms/available-algorithms/community_detection',
        permanent: true
      },
      {
        source: '/mage/algorithms/dynamic-graph-analytics/community-detection-online-algorithm',
        destination: '/database/advanced-algorithms/available-algorithms/community_detection_online',
        permanent: true
      },
      {
        source: '/mage/query-modules/cpp/community-detection-online',
        destination: '/database/advanced-algorithms/available-algorithms/community_detection_online',
        permanent: true
      },
      {
        source: '/mage/query-modules/cpp/conditional-execution',
        destination: '/database/advanced-algorithms/available-algorithms/do',
        permanent: true
      },
      {
        source: '/advanced-algorithms/available-algorithms/conditional_execution',
        destination: '/database/advanced-algorithms/available-algorithms/do',
        permanent: true
      },
      {
        source: '/mage/query-modules/cuda/cugraph',
        destination: '/database/advanced-algorithms/available-algorithms/cugraph',
        permanent: true
      },
      {
        source: '/mage/algorithms/traditional-graph-analytics/cycle-detection-algorithm',
        destination: '/database/advanced-algorithms/available-algorithms/cycles',
        permanent: true
      },
      {
        source: '/mage/query-modules/cpp/cycles',
        destination: '/database/advanced-algorithms/available-algorithms/cycles',
        permanent: true
      },
      {
        source: '/mage/algorithms/traditional-graph-analytics/degree-centrality-algorithm',
        destination: '/database/advanced-algorithms/available-algorithms/degree_centrality',
        permanent: true
      },
      {
        source: '/mage/query-modules/cpp/degree-centrality',
        destination: '/database/advanced-algorithms/available-algorithms/degree_centrality',
        permanent: true
      },
      {
        source: '/mage/query-modules/cpp/distance-calculator',
        destination: '/database/advanced-algorithms/available-algorithms/distance_calculator',
        permanent: true
      },
      {
        source: '/mage/query-modules/python/elasticsearch-synchronization',
        destination: '/database/advanced-algorithms/available-algorithms/elasticsearch_synchronization',
        permanent: true
      },
      {
        source: '/mage/query-modules/python/export-util',
        destination: '/database/advanced-algorithms/available-algorithms/export_util',
        permanent: true
      },
      {
        source: '/mage/algorithms/machine-learning-graph-analytics/gnn-algorithm',
        destination: '/database/advanced-algorithms/available-algorithms/gnn_link_prediction',
        permanent: true
      },
      {
        source: '/mage/algorithms/machine-learning-graph-analytics/link-prediction-algorithm',
        destination: '/database/advanced-algorithms/available-algorithms/gnn_link_prediction',
        permanent: true
      },
      {
        source: '/mage/query-modules/python/link-prediction-with-gnn',
        destination: '/database/advanced-algorithms/available-algorithms/gnn_link_prediction',
        permanent: true
      },
      {
        source: '/mage/algorithms/machine-learning-graph-analytics/node-classification-algorithm',
        destination: '/database/advanced-algorithms/available-algorithms/gnn_node_classification',
        permanent: true
      },
      {
        source: '/mage/query-modules/python/node-classification-with-gnn',
        destination: '/database/advanced-algorithms/available-algorithms/gnn_node_classification',
        permanent: true
      },
      {
        source: '/mage/query-modules/python/graph-analyzer',
        destination: '/database/advanced-algorithms/available-algorithms/graph_analyzer',
        permanent: true
      },
      {
        source: '/mage/algorithms/traditional-graph-analytics/graph-coloring-algorithm',
        destination: '/database/advanced-algorithms/available-algorithms/graph_coloring',
        permanent: true
      },
      {
        source: '/mage/query-modules/python/graph-coloring',
        destination: '/database/advanced-algorithms/available-algorithms/graph_coloring',
        permanent: true
      },
      {
        source: '/mage/query-modules/cpp/graph-util',
        destination: '/database/advanced-algorithms/available-algorithms/graph_util',
        permanent: true
      },
      {
        source: '/mage/query-modules/python/igraphalg',
        destination: '/database/advanced-algorithms/available-algorithms/igraphalg',
        permanent: true
      },
      {
        source: '/mage/query-modules/python/import-util',
        destination: '/database/advanced-algorithms/available-algorithms/import_util',
        permanent: true
      },
      {
        source: '/mage/query-modules/python/json-util',
        destination: '/database/advanced-algorithms/available-algorithms/json_util',
        permanent: true
      },
      {
        source: '/mage/algorithms/machine-learning-graph-analytics/k-means-clustering-algorithm',
        destination: '/database/advanced-algorithms/available-algorithms/kmeans_clustering',
        permanent: true
      },
      {
        source: '/mage/algorithms/traditional-graph-analytics/katz-centrality-algorithm',
        destination: '/database/advanced-algorithms/available-algorithms/katz_centrality',
        permanent: true
      },
      {
        source: '/mage/query-modules/cpp/katz-centrality',
        destination: '/database/advanced-algorithms/available-algorithms/katz_centrality',
        permanent: true
      },
      {
        source: '/mage/algorithms/dynamic-graph-analytics/katz-centrality-online-algorithm',
        destination: '/database/advanced-algorithms/available-algorithms/katz_centrality_online',
        permanent: true
      },
      {
        source: '/mage/query-modules/cpp/katz-centrality-online',
        destination: '/database/advanced-algorithms/available-algorithms/katz_centrality_online',
        permanent: true
      },
      {
        source: '/mage/query-modules/python/kmeans',
        destination: '/database/advanced-algorithms/available-algorithms/kmeans_clustering',
        permanent: true
      },
      {
        source: '/mage/query-modules/python/llm-util',
        destination: '/database/advanced-algorithms/available-algorithms/llm_util',
        permanent: true
      },
      {
        source: '/mage/query-modules/cpp/map',
        destination: '/database/advanced-algorithms/available-algorithms/map',
        permanent: true
      },
      {
        source: '/mage/algorithms/traditional-graph-analytics/maximum-flow-algorithm',
        destination: '/database/advanced-algorithms/available-algorithms/max_flow',
        permanent: true
      },
      {
        source: '/mage/query-modules/python/max-flow',
        destination: '/database/advanced-algorithms/available-algorithms/max_flow',
        permanent: true
      },
      {
        source: '/mage/query-modules/python/meta-util',
        destination: '/database/advanced-algorithms/available-algorithms/meta_util',
        permanent: true
      },
      {
        source: '/mage/query-modules/python/migrate',
        destination: '/database/advanced-algorithms/available-algorithms/migrate',
        permanent: true
      },
      {
        source: '/memgraph/query-modules/mgps.py',
        destination: '/database/advanced-algorithms/available-algorithms/mgps',
        permanent: true
      },
      {
        source: '/mage/algorithms/traditional-graph-analytics/node-similarity-algorithm',
        destination: '/database/advanced-algorithms/available-algorithms/node_similarity',
        permanent: true
      },
      {
        source: '/mage/query-modules/cpp/node-similarity',
        destination: '/database/advanced-algorithms/available-algorithms/node_similarity',
        permanent: true
      },
      {
        source: '/mage/algorithms/machine-learning-graph-analytics/graph-clustering-algorithm',
        destination: '/database/advanced-algorithms/available-algorithms/node2vec',
        permanent: true
      },
      {
        source: '/mage/algorithms/machine-learning-graph-analytics/node2vec-algorithm',
        destination: '/database/advanced-algorithms/available-algorithms/node2vec',
        permanent: true
      },
      {
        source: '/mage/query-modules/python/node2vec',
        destination: '/database/advanced-algorithms/available-algorithms/node2vec',
        permanent: true
      },
      {
        source: '/mage/algorithms/dynamic-graph-analytics/node2vec-online-algorithm',
        destination: '/database/advanced-algorithms/available-algorithms/node2vec_online',
        permanent: true
      },
      {
        source: '/mage/query-modules/python/node2vec-online',
        destination: '/database/advanced-algorithms/available-algorithms/node2vec_online',
        permanent: true
      },
      {
        source: '/mage/query-modules/python/nxalg',
        destination: '/database/advanced-algorithms/available-algorithms/nxalg',
        permanent: true
      },
      {
        source: '/mage/algorithms/traditional-graph-analytics/pagerank-algorithm',
        destination: '/database/advanced-algorithms/available-algorithms/pagerank',
        permanent: true
      },
      {
        source: '/mage/query-modules/cpp/pagerank',
        destination: '/database/advanced-algorithms/available-algorithms/pagerank',
        permanent: true
      },
      {
        source: '/mage/algorithms/dynamic-graph-analytics/pagerank-online-algorithm',
        destination: '/database/advanced-algorithms/available-algorithms/pagerank_online',
        permanent: true
      },
      {
        source: '/mage/query-modules/cpp/pagerank-online',
        destination: '/database/advanced-algorithms/available-algorithms/pagerank_online',
        permanent: true
      },
      {
        source: '/mage/query-modules/cpp/periodic',
        destination: '/database/advanced-algorithms/available-algorithms/periodic',
        permanent: true
      },
      {
        source: '/mage/query-modules/python/set-cover',
        destination: '/database/advanced-algorithms/available-algorithms/set_cover',
        permanent: true
      },
      {
        source: '/mage/query-modules/cpp/set-property',
        destination: '/database/advanced-algorithms/available-algorithms/set_property',
        permanent: true
      },
      {
        source: '/mage/algorithms/machine-learning-graph-analytics/temporal-graph-networks',
        destination: '/database/advanced-algorithms/available-algorithms/tgn',
        permanent: true
      },
      {
        source: '/mage/query-modules/python/temporal-graph-networks',
        destination: '/database/advanced-algorithms/available-algorithms/tgn',
        permanent: true
      },
      {
        source: '/mage/query-modules/python/tsp',
        destination: '/database/advanced-algorithms/available-algorithms/tsp',
        permanent: true
      },
      {
        source: '/mage/algorithms/traditional-graph-analytics/union-find-algorithm',
        destination: '/database/advanced-algorithms/available-algorithms/union_find',
        permanent: true
      },
      {
        source: '/mage/query-modules/python/union-find',
        destination: '/database/advanced-algorithms/available-algorithms/union_find',
        permanent: true
      },
      {
        source: '/mage/query-modules/cpp/uuid-generator',
        destination: '/database/advanced-algorithms/available-algorithms/uuid_generator',
        permanent: true
      },
      {
        source: '/mage/query-modules/python/vrp',
        destination: '/database/advanced-algorithms/available-algorithms/vrp',
        permanent: true
      },
      {
        source: '/mage/query-modules/cpp/weakly-connected-components',
        destination: '/database/advanced-algorithms/available-algorithms/weakly_connected_components',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/built-in-graph-algorithms',
        destination: '/database/advanced-algorithms/deep-path-traversal',
        permanent: true
      },
      {
        source: '/mage/installation',
        destination: '/database/advanced-algorithms/install-mage',
        permanent: true
      },
      {
        source: '/mage/installation/cugraph',
        destination: '/database/advanced-algorithms/install-mage',
        permanent: true
      },
      {
        source: '/mage/installation/docker-build',
        destination: '/database/advanced-algorithms/install-mage',
        permanent: true
      },
      {
        source: '/mage/installation/docker-hub',
        destination: '/database/advanced-algorithms/install-mage',
        permanent: true
      },
      {
        source: '/mage/installation/source',
        destination: '/database/advanced-algorithms/install-mage',
        permanent: true
      },
      {
        source: '/mage/how-to-guides/run-a-query-module',
        destination: '/database/advanced-algorithms/run-algorithms',
        permanent: true
      },
      {
        source: '/mage/how-to-guides/run-a-subgraph-module',
        destination: '/database/advanced-algorithms/run-algorithms',
        permanent: true
      },
      {
        source: '/mage/usage/calling-procedures',
        destination: '/database/advanced-algorithms/run-algorithms',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides/networkx',
        destination: '/database/advanced-algorithms/utilize-networkx',
        permanent: true
      },
      {
        source: '/memgraph/tutorials/social-network-analysis',
        destination: '/database/advanced-algorithms/utilize-networkx',
        permanent: true
      },
      {
        source: '/memgraph/tutorials/understanding-music-with-modules',
        destination: '/database/advanced-algorithms/utilize-networkx',
        permanent: true
      },
      {
        source: '/memgraph/connect-to-memgraph/drivers',
        destination: '/database/client-libraries',
        permanent: true
      },
      {
        source: '/memgraph/connect-to-memgraph/drivers/c-sharp',
        destination: '/database/client-libraries/c-sharp',
        permanent: true
      },
      {
        source: '/memgraph/connect-to-memgraph/drivers/go',
        destination: '/database/client-libraries/go',
        permanent: true
      },
      {
        source: '/memgraph/connect-to-memgraph/drivers/java',
        destination: '/database/client-libraries/java',
        permanent: true
      },
      {
        source: '/memgraph/connect-to-memgraph/drivers/javascript',
        destination: '/database/client-libraries/javascript',
        permanent: true
      },
      {
        source: '/memgraph/connect-to-memgraph/websocket',
        destination: '/database/client-libraries/javascript',
        permanent: true
      },
      {
        source: '/memgraph/connect-to-memgraph/drivers/nodejs',
        destination: '/database/client-libraries/nodejs',
        permanent: true
      },
      {
        source: '/memgraph/connect-to-memgraph/drivers/php',
        destination: '/database/client-libraries/php',
        permanent: true
      },
      {
        source: '/memgraph/connect-to-memgraph/drivers/python',
        destination: '/database/client-libraries/python',
        permanent: true
      },
      {
        source: '/memgraph/connect-to-memgraph/drivers/rust',
        destination: '/database/client-libraries/rust',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/audit-log',
        destination: '/database/database-management/logs',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/auth-module',
        destination: '/database/database-management/authentication-and-authorization/auth-system-integrations',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides/config-logs',
        destination: '/database/database-management/configuration',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/configuration',
        destination: '/database/database-management/configuration',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides/create-backup',
        destination: '/database/fundamentals/data-durability',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/backup',
        destination: '/database/fundamentals/data-durability',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides/enterprise-features',
        destination: '/database/getting-started/community-and-enterprise',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/enabling-enterprise',
        destination: '/database/database-management/enterprise-license',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/enterprise-features',
        destination: '/database/getting-started/community-and-enterprise',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/runtime-settings',
        destination: '/database/database-management/enterprise-license',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/exposing-system-metrics',
        destination: '/database/database-management/monitoring',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides/manage-users-using-ldap',
        destination: '/database/database-management/authentication-and-authorization/auth-system-integrations',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/ldap-security',
        destination: '/database/database-management/authentication-and-authorization/auth-system-integrations',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/metadata',
        destination: '/database/database-management/query-metadata',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/monitoring-server',
        destination: '/database/database-management/monitoring',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/multi-tenancy',
        destination: '/database/database-management/multi-tenancy',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides/replication',
        destination: '/database/database-management/clustering/replication',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/replication',
        destination: '/database/database-management/clustering/replication',
        permanent: true
      },
      {
        source: '/memgraph/under-the-hood/replication',
        destination: '/database/database-management/clustering/replication',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides/manage-label-based-access-control',
        destination: '/database/database-management/authentication-and-authorization/role-based-access-control',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides/manage-user-privileges',
        destination: '/database/database-management/authentication-and-authorization/role-based-access-control',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/security',
        destination: '/database/database-management/authentication-and-authorization/role-based-access-control',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/users',
        destination: '/database/database-management/authentication-and-authorization/role-based-access-control',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/server-stats',
        destination: '/database/database-management/server-stats',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides/encryption',
        destination: '/database/database-management/ssl-encryption',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/encryption',
        destination: '/database/database-management/ssl-encryption',
        permanent: true
      },
      {
        source: '/cypher-manual/query-modules',
        destination: '/database/custom-query-modules',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/query-modules/implement-custom-query-modules/overview',
        destination: '/database/custom-query-modules',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/query-modules/api/c-api',
        destination: '/database/custom-query-modules/c/c-api',
        permanent: true
      },
      {
        source: '/mage/contributing',
        destination: '/database/custom-query-modules/contributing',
        permanent: true
      },
      {
        source: '/mage/how-to-guides/create-a-new-module-cpp',
        destination: '/database/custom-query-modules/cpp',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/query-modules/api/cpp-api',
        destination: '/database/custom-query-modules/cpp/cpp-api',
        permanent: true
      },
      {
        source: '/mage/usage/loading-modules',
        destination: '/database/custom-query-modules/manage-query-modules',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides/query-modules',
        destination: '/database/custom-query-modules/manage-query-modules',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/query-modules/load-call-query-modules',
        destination: '/database/custom-query-modules/manage-query-modules',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/query-modules/module-file-utilities',
        destination: '/database/custom-query-modules/manage-query-modules',
        permanent: true
      },
      {
        source: '/mage/how-to-guides/create-a-new-module-python',
        destination: '/database/custom-query-modules/python',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides/managing-python-environment',
        destination: '/database/custom-query-modules/python',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/query-modules/api/mock-python-api',
        destination: '/database/custom-query-modules/python/mock-python-api',
        permanent: true
      },
      {
        source: '/memgraph/tutorials/implement-custom-query-module-in-python',
        destination: '/database/custom-query-modules/python/implement-custom-query-module-in-python',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/query-modules/api/python-api',
        destination: '/database/custom-query-modules/python/python-api',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/query-modules/implement-custom-query-modules/custom-query-module-example',
        destination: '/database/custom-query-modules/python/python-example',
        permanent: true
      },
      {
        source: '/memgraph/import-data',
        destination: '/database/data-migration',
        permanent: true
      },
      {
        source: '/memgraph/import-data/files/overview',
        destination: '/database/data-migration',
        permanent: true
      },
      {
        source: '/cypher-manual/clauses/load-csv',
        destination: '/database/data-migration/csv',
        permanent: true
      },
      {
        source: '/memgraph/import-data/load-csv-clause',
        destination: '/database/data-migration/csv',
        permanent: true
      },
      {
        source: '/memgraph/tutorials/migrate-from-neo4j',
        destination: '/database/data-migration/csv',
        permanent: true
      },
      {
        source: '/memgraph/tutorials/migrate-relational-database',
        destination: '/database/data-migration/csv',
        permanent: true
      },
      {
        source: '/memgraph/import-data/files/cypherl',
        destination: '/database/data-migration/cypherl',
        permanent: true
      },
      {
        source: '/memgraph/export-data',
        destination: '/database/data-migration/export-data',
        permanent: true
      },
      {
        source: '/memgraph/import-data/files/load-json',
        destination: '/database/data-migration/json',
        permanent: true
      },
      {
        source: '/memgraph/import-data/migrate/mysql',
        destination: '/database/data-migration/migrate-from-rdbms',
        permanent: true
      },
      {
        source: '/memgraph/import-data/migrate/postgresql',
        destination: '/database/data-migration/migrate-from-rdbms',
        permanent: true
      },
      {
        source: '/memgraph/import-data/data-streams/overview',
        destination: '/database/data-migration/data-streams',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/streams',
        destination: '/database/data-migration/data-streams',
        permanent: true
      },
      {
        source: '/memgraph/tutorials/graph-stream-processing-with-kafka',
        destination: '/database/data-migration/data-streams/graph-stream-processing-with-kafka',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides/streams/manage-streams-lab',
        destination: '/database/memgraph-lab/features/streams',
        permanent: true
      },
      {
        source: '/memgraph/import-data/data-streams/manage-streams-lab',
        destination: '/database/memgraph-lab/features/streams',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides/streams/manage-streams',
        destination: '/database/data-migration/data-streams/manage-streams-query',
        permanent: true
      },
      {
        source: '/memgraph/import-data/data-streams/manage-streams',
        destination: '/database/data-migration/data-streams/manage-streams-query',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/streams/transformation-modules',
        destination: '/database/data-migration/data-streams/transformation-modules',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/streams/transformation-modules/api/c-api',
        destination: '/database/data-migration/data-streams/transformation-modules/c-api',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/streams/transformation-modules/api/python-api',
        destination: '/database/data-migration/data-streams/transformation-modules/python-api',
        permanent: true
      },
      {
        source: '/data-visualization',
        destination: '/database/memgraph-lab',
        permanent: true
      },
      {
        source: '/memgraph-lab/graph-style-script-language',
        destination: '/database/memgraph-lab/features/graph-style-script',
        permanent: true
      },
      {
        source: '/memgraph-lab/style-script/reference-guide',
        destination: '/database/memgraph-lab/features/graph-style-script',
        permanent: true
      },
      {
        source: '/memgraph-lab/style-script/gss-colors',
        destination: '/database/memgraph-lab/features/graph-style-script/built-in-elements#colors',
        permanent: true
      },
      {
        source: '/memgraph-lab/style-script/gss-functions',
        destination: '/database/memgraph-lab/features/graph-style-script/built-in-elements#functions',
        permanent: true
      },
      {
        source: '/memgraph-lab/style-script/gss-variables',
        destination: '/database/memgraph-lab/features/graph-style-script/built-in-elements#variables',
        permanent: true
      },
      {
        source: '/memgraph-lab/style-script/gss-edgestyle-directive',
        destination: '/database/memgraph-lab/features/graph-style-script/directive-properties#edgestyle-directive',
        permanent: true
      },
      {
        source: '/memgraph-lab/style-script/gss-nodestyle-directive',
        destination: '/database/memgraph-lab/features/graph-style-script/directive-properties#nodestyle-directive',
        permanent: true
      },
      {
        source: '/memgraph-lab/style-script/gss-viewstyle-directive',
        destination: '/database/memgraph-lab/features/graph-style-script/directive-properties#viewstyle-directive',
        permanent: true
      },
      {
        source: '/memgraph-lab/style-script/gss-viewstyle-map-directive',
        destination: '/database/memgraph-lab/features/graph-style-script/directive-properties#viewstylemap-directive',
        permanent: true
      },
      {
        source: '/memgraph-lab/connect-to-memgraph',
        destination: '/database/memgraph-lab/getting-started/connection-types',
        permanent: true
      },
      {
        source: '/memgraph-lab/installation',
        destination: '/database/memgraph-lab/getting-started/installation-and-deployment',
        permanent: true
      },
      {
        source: '/memgraph-lab/installation/linux',
        destination: '/database/memgraph-lab/getting-started/installation-and-deployment',
        permanent: true
      },
      {
        source: '/memgraph-lab/installation/macos',
        destination: '/database/memgraph-lab/getting-started/installation-and-deployment',
        permanent: true
      },
      {
        source: '/memgraph-lab/installation/windows',
        destination: '/database/memgraph-lab/getting-started/installation-and-deployment',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides/font-awesome-for-node-images',
        destination: '/database/memgraph-lab/features/graph-style-script/style-your-graphs-in-memgraph-lab#use-font-awesome-for-node-images',
        permanent: true
      },
      {
        source: '/memgraph/tutorials/style-your-graphs-in-memgraph-lab',
        destination: '/database/memgraph-lab/features/graph-style-script/style-your-graphs-in-memgraph-lab',
        permanent: true
      },
      {
        source: '/memgraph-lab/user-manual',
        destination: '/database/memgraph-lab',
        permanent: true
      },
      {
        source: '/cypher-manual/working-with-memgraph',
        destination: '/',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide',
        destination: '/database/fundamentals',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides/constraints/existence-constraint',
        destination: '/database/fundamentals/constraints',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides/constraints/uniqueness-constraint',
        destination: '/database/fundamentals/constraints',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides/indexes',
        destination: '/database/fundamentals/indexes',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/indexing',
        destination: '/database/fundamentals/indexes',
        permanent: true
      },
      {
        source: '/memgraph/under-the-hood/indexing',
        destination: '/database/fundamentals/indexes',
        permanent: true
      },
      {
        source: '/memgraph/under-the-hood/storage',
        destination: '/database/fundamentals/storage-memory-usage',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/storage-modes',
        destination: '/database/fundamentals/storage-memory-usage',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/memory-control',
        destination: '/database/fundamentals/storage-memory-usage',
        permanent: true
      },
      {
        source: '/memgraph/under-the-hood/telemetry',
        destination: '/database/fundamentals/telemetry',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/transactions',
        destination: '/database/fundamentals/transactions',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides/set-up-triggers',
        destination: '/database/fundamentals/triggers',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/triggers',
        destination: '/database/fundamentals/triggers',
        permanent: true
      },
      {
        source: '/memgraph/connect-to-memgraph/mgconsole',
        destination: '/database/getting-started/cli',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/data-types',
        destination: '/database/fundamentals/data-types',
        permanent: true
      },
      {
        source: '/memgraph/tutorials/first-steps-with-memgraph',
        destination: '/database/getting-started',
        permanent: true
      },
      {
        source: '/memgraph/installation',
        destination: '/database/getting-started/install-memgraph',
        permanent: true
      },
      {
        source: '/memgraph/install-memgraph-on-debian',
        destination: '/database/getting-started/install-memgraph/linux',
        permanent: true
      },
      {
        source: '/memgraph/installation/direct-download-links',
        destination: '/database/getting-started/install-memgraph/direct-download-links',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides/work-with-docker',
        destination: '/database/getting-started/install-memgraph/docker',
        permanent: true
      },
      {
        source: '/memgraph/install-memgraph-db-on-linux-docker',
        destination: '/database/getting-started/install-memgraph/docker',
        permanent: true
      },
      {
        source: '/memgraph/install-memgraph-db-on-macos-docker',
        destination: '/database/getting-started/install-memgraph/docker',
        permanent: true
      },
      {
        source: '/memgraph/install-memgraph-db-on-windows-docker',
        destination: '/database/getting-started/install-memgraph/docker',
        permanent: true
      },
      {
        source: '/memgraph/install-memgraph-on-linux-docker',
        destination: '/database/getting-started/install-memgraph/docker',
        permanent: true
      },
      {
        source: '/memgraph/install-memgraph-on-macos-docker',
        destination: '/database/getting-started/install-memgraph/docker',
        permanent: true
      },
      {
        source: '/memgraph/install-memgraph-on-windows-docker',
        destination: '/database/getting-started/install-memgraph/docker',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/deployment/docker',
        destination: '/database/getting-started/install-memgraph/docker-compose',
        permanent: true
      },
      {
        source: '/memgraph/linux-installation-troubleshooting',
        destination: '/database/getting-started/install-memgraph/linux#troubleshooting',
        permanent: true
      },
      {
        source: '/memgraph/macos-installation-troubleshooting',
        destination: '/database/getting-started/install-memgraph/docker',
        permanent: true
      },
      {
        source: '/memgraph/windows-installation-troubleshooting',
        destination: '/database/getting-started/install-memgraph/docker',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/deployment/kubernetes',
        destination: '/database/getting-started/install-memgraph/kubernetes',
        permanent: true
      },
      {
        source: '/memgraph-cloud',
        destination: '/database/getting-started/install-memgraph/memgraph-cloud',
        permanent: true
      },
      {
        source: '/memgraph-cloud/cloud-account',
        destination: '/database/getting-started/install-memgraph/memgraph-cloud',
        permanent: true
      },
      {
        source: '/memgraph-cloud/cloud-connect',
        destination: '/database/getting-started/install-memgraph/memgraph-cloud',
        permanent: true
      },
      {
        source: '/memgraph-cloud/cloud-projects',
        destination: '/database/getting-started/install-memgraph/memgraph-cloud',
        permanent: true
      },
      {
        source: '/memgraph-cloud/payment',
        destination: '/database/getting-started/install-memgraph/memgraph-cloud',
        permanent: true
      },
      {
        source: '/memgraph/install-memgraph-from-rpm',
        destination: '/database/getting-started/install-memgraph',
        permanent: true
      },
      {
        source: '/memgraph/install-memgraph-on-ubuntu',
        destination: '/database/getting-started/install-memgraph/linux',
        permanent: true
      },
      {
        source: '/memgraph/install-memgraph-on-windows-wsl',
        destination: '/database/getting-started/install-memgraph/wsl',
        permanent: true
      },
      {
        source: '/memgraph/tutorials/install-memgraph-windows-10',
        destination: '/database/getting-started/install-memgraph/wsl',
        permanent: true
      },
      {
        source: '/memgraph/tutorials/graph-modeling',
        destination: '/database/data-modeling',
        permanent: true
      },
      {
        source: '/errors',
        destination: '/database/help-center/errors',
        permanent: true
      },
      {
        source: '/errors/memgraph/auth',
        destination: '/database/help-center/errors/auth',
        permanent: true
      },
      {
        source: '/errors/memgraph/durability',
        destination: '/database/help-center/errors/durability',
        permanent: true
      },
      {
        source: '/errors/memgraph/memory',
        destination: '/database/help-center/errors/memory',
        permanent: true
      },
      {
        source: '/errors/memgraph/modules',
        destination: '/database/help-center/errors/modules',
        permanent: true
      },
      {
        source: '/errors/memgraph/ports',
        destination: '/database/help-center/errors/ports',
        permanent: true
      },
      {
        source: '/errors/memgraph/python-modules',
        destination: '/database/help-center/errors/python-modules',
        permanent: true
      },
      {
        source: '/errors/memgraph/replication',
        destination: '/database/help-center/errors/replication',
        permanent: true
      },
      {
        source: '/errors/memgraph/snapshots',
        destination: '/database/help-center/errors/snapshots',
        permanent: true
      },
      {
        source: '/errors/memgraph/socket',
        destination: '/database/help-center/errors/socket',
        permanent: true
      },
      {
        source: '/errors/memgraph/ssl',
        destination: '/database/help-center/errors/ssl',
        permanent: true
      },
      {
        source: '/errors/memgraph/unknown',
        destination: '/database/help-center/errors/unknown',
        permanent: true
      },
      {
        source: '/help-center/faq/cloud',
        destination: '/database/help-center/faq',
        permanent: true
      },
      {
        source: '/help-center/faq/mage',
        destination: '/database/help-center/faq',
        permanent: true
      },
      {
        source: '/help-center/faq/memgraph',
        destination: '/database/help-center/faq',
        permanent: true
      },
      {
        source: '/help-center/faq/memgraph-lab',
        destination: '/database/help-center/faq',
        permanent: true
      },
      {
        source: '/cypher-manual',
        destination: '/database/querying',
        permanent: true
      },
      {
        source: '/cypher-manual/cypher-query-language',
        destination: '/database/querying',
        permanent: true
      },
      {
        source: '/cypher-manual/clauses',
        destination: '/database/querying/clauses',
        permanent: true
      },
      {
        source: '/cypher-manual/extension-clauses',
        destination: '/database/querying/clauses',
        permanent: true
      },
      {
        source: '/cypher-manual/clauses/call',
        destination: '/database/querying/clauses/call',
        permanent: true
      },
      {
        source: '/cypher-manual/clauses/create',
        destination: '/database/querying/clauses/create',
        permanent: true
      },
      {
        source: '/cypher-manual/clauses/delete',
        destination: '/database/querying/clauses/delete',
        permanent: true
      },
      {
        source: '/cypher-manual/clauses/explain',
        destination: '/database/querying/clauses/explain',
        permanent: true
      },
      {
        source: '/cypher-manual/clauses/match',
        destination: '/database/querying/clauses/match',
        permanent: true
      },
      {
        source: '/cypher-manual/clauses/merge',
        destination: '/database/querying/clauses/merge',
        permanent: true
      },
      {
        source: '/cypher-manual/clauses/optional-match',
        destination: '/database/querying/clauses/optional-match',
        permanent: true
      },
      {
        source: '/cypher-manual/clauses/profile',
        destination: '/database/querying/clauses/profile',
        permanent: true
      },
      {
        source: '/cypher-manual/clauses/remove',
        destination: '/database/querying/clauses/remove',
        permanent: true
      },
      {
        source: '/cypher-manual/clauses/return',
        destination: '/database/querying/clauses/return',
        permanent: true
      },
      {
        source: '/cypher-manual/clauses/set',
        destination: '/database/querying/clauses/set',
        permanent: true
      },
      {
        source: '/cypher-manual/clauses/union',
        destination: '/database/querying/clauses/union',
        permanent: true
      },
      {
        source: '/cypher-manual/clauses/unwind',
        destination: '/database/querying/clauses/unwind',
        permanent: true
      },
      {
        source: '/cypher-manual/clauses/where',
        destination: '/database/querying/clauses/where',
        permanent: true
      },
      {
        source: '/cypher-manual/clauses/with',
        destination: '/database/querying/clauses/with',
        permanent: true
      },
      {
        source: '/cypher-manual/connecting-nodes',
        destination: '/database/querying/create-graph-objects',
        permanent: true
      },
      {
        source: '/cypher-manual/import-data',
        destination: '/database/querying/create-graph-objects',
        permanent: true
      },
      {
        source: '/cypher-manual/differences',
        destination: '/database/querying/differences-in-cypher-implementations',
        permanent: true
      },
      {
        source: '/memgraph/tutorials/exploring-datasets',
        destination: '/database/querying/exploring-datasets',
        permanent: true
      },
      {
        source: '/memgraph/tutorials/analyzing-ted-talks',
        destination: '/database/querying/exploring-datasets/analyzing-ted-talks',
        permanent: true
      },
      {
        source: '/memgraph/tutorials/backpacking-through-europe',
        destination: '/database/querying/exploring-datasets/backpacking-through-europe',
        permanent: true
      },
      {
        source: '/memgraph/tutorials/exploring-the-european-road-network',
        destination: '/database/querying/exploring-datasets/exploring-the-european-road-network',
        permanent: true
      },
      {
        source: '/memgraph/tutorials/football-transfers',
        destination: '/database/querying/exploring-datasets/football-transfers',
        permanent: true
      },
      {
        source: '/memgraph/tutorials/got-deaths',
        destination: '/database/querying/exploring-datasets/got-deaths',
        permanent: true
      },
      {
        source: '/memgraph/tutorials/graphing-the-premier-league',
        destination: '/database/querying/exploring-datasets/graphing-the-premier-league',
        permanent: true
      },
      {
        source: '/memgraph/tutorials/marvel-universe',
        destination: '/database/querying/exploring-datasets/marvel-universe',
        permanent: true
      },
      {
        source: '/memgraph/tutorials/movie-recommendation',
        destination: '/database/querying/exploring-datasets/movie-recommendation',
        permanent: true
      },
      {
        source: '/cypher-manual/other-features',
        destination: '/database/querying/expressions',
        permanent: true
      },
      {
        source: '/cypher-manual/functions',
        destination: '/database/querying/functions',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/analyze-graph',
        destination: '/database/fundamentals/indexes#analyze-graph',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/inspecting-queries',
        destination: '/database/querying/clauses/explain',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/profiling-queries',
        destination: '/database/querying/best-practices#profiling-queries',
        permanent: true
      },
      {
        source: '/cypher-manual/deleting-nodes-and-relationships',
        destination: '/database/querying/read-and-modify-data',
        permanent: true
      },
      {
        source: '/cypher-manual/reading-existing-data',
        destination: '/database/querying/read-and-modify-data',
        permanent: true
      },
      {
        source: '/cypher-manual/updating-nodes-and-relationships',
        destination: '/database/querying/read-and-modify-data',
        permanent: true
      },
      {
        source: '/mage/changelog',
        destination: '/database/release-notes',
        permanent: true
      },
      {
        source: '/memgraph-lab/changelog',
        destination: '/database/release-notes',
        permanent: true
      },
      {
        source: '/memgraph/changelog',
        destination: '/database/release-notes',
        permanent: true
      },
      //START Redirects that have no content in new structure
      {
        source: '/connect-to-memgraph',
        destination: '/',
        permanent: true
      },
      {
        source: '/cypher-manual/what-are-graph-databases',
        destination: '/',
        permanent: true
      },
      {
        source: '/mage/use-cases/bioinformatics',
        destination: 'https://memgraph.com/use-cases',
        permanent: true
      },
      {
        source: '/mage/use-cases/computer-security',
        destination: 'https://memgraph.com/use-cases',
        permanent: true
      },
      {
        source: '/mage/use-cases/drug-discovery',
        destination: 'https://memgraph.com/use-cases',
        permanent: true
      },
      {
        source: '/mage/use-cases/finance',
        destination: 'https://memgraph.com/use-cases',
        permanent: true
      },
      {
        source: '/mage/use-cases/knowledge-graph',
        destination: 'https://memgraph.com/use-cases',
        permanent: true
      },
      {
        source: '/mage/use-cases/power-grids',
        destination: 'https://memgraph.com/use-cases',
        permanent: true
      },
      {
        source: '/mage/use-cases/process-engineering',
        destination: 'https://memgraph.com/use-cases',
        permanent: true
      },
      {
        source: '/mage/use-cases/retail',
        destination: 'https://memgraph.com/use-cases',
        permanent: true
      },
      {
        source: '/mage/use-cases/social-media',
        destination: 'https://memgraph.com/use-cases',
        permanent: true
      },
      {
        source: '/mage/use-cases/telecommunication',
        destination: 'https://memgraph.com/use-cases',
        permanent: true
      },
      {
        source: '/mage/use-cases/transportation',
        destination: 'https://memgraph.com/use-cases',
        permanent: true
      },
      {
        source: '/memgraph/connect-to-memgraph',
        destination: '/',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides',
        destination: '/',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides/use-init-flags',
        destination: '/',
        permanent: true
      },
      {
        source: '/memgraph/tutorials',
        destination: '/',
        permanent: true
      },
      {
        source: '/memgraph/under-the-hood',
        destination: '/',
        permanent: true
      },
      //END Redirects that have no content in new structure
      //START Old Docusarus redirects
      {
        source: '/memgraph/tutorials-overview',
        destination: '/',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides-overview',
        destination: '/',
        permanent: true
      },
      {
        source: '/memgraph/getting-started/querying/querying',
        destination: '/',
        permanent: true
      },
      {
        source: '/memgraph/getting-started/querying',
        destination: '/',
        permanent: true
      },
      {
        source: '/memgraph/connection-methods',
        destination: '/',
        permanent: true
      },
      {
        source: '/memgraph/tutorials/tutorials',
        destination: '/',
        permanent: true
      },
      {
        source: '/memgraph/database-functionalities',
        destination: '/',
        permanent: true
      },
      {
        source: '/memgraph/concepts',
        destination: '/',
        permanent: true
      },
      {
        source: '/memgraph/reference-overview/query-modules',
        destination: '/database/advanced-algorithms',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides-overview/use-query-modules-provided-by-memgraph',
        destination: '/database/advanced-algorithms/available-algorithms',
        permanent: true
      },
      {
        source: '/memgraph/database-functionalities/query-modules/built-in-query-modules',
        destination: '/database/advanced-algorithms/available-algorithms',
        permanent: true
      },
      {
        source: '/mage/query-modules/python/distance-calculator',
        destination: '/database/advanced-algorithms/available-algorithms/distance_calculator',
        permanent: true
      },
      {
        source: '/memgraph/reference-overview/graph-algorithms',
        destination: '/database/advanced-algorithms/deep-path-traversal',
        permanent: true
      },
      {
        source: '/memgraph/concepts-overview/graph-algorithms',
        destination: '/database/advanced-algorithms/deep-path-traversal',
        permanent: true
      },
      {
        source: '/memgraph/concepts/graph-algorithms',
        destination: '/database/advanced-algorithms/deep-path-traversal',
        permanent: true
      },
      {
        source: '/memgraph/under-the-hood/graph-algorithms',
        destination: '/database/advanced-algorithms/deep-path-traversal',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/graph-algorithms',
        destination: '/database/advanced-algorithms/deep-path-traversal',
        permanent: true
      },
      {
        source: '/memgraph/tutorials-overview/understanding-music-with-modules',
        destination: '/database/advanced-algorithms/utilize-networkx',
        permanent: true
      },
      {
        source: '/memgraph/tutorials-overview/social-network-analysis',
        destination: '/database/advanced-algorithms/utilize-networkx',
        permanent: true
      },
      {
        source: '/memgraph/reference-overview/networkx',
        destination: '/database/advanced-algorithms/utilize-networkx',
        permanent: true
      },
      {
        source: '/memgraph/reference-overview/networkx/graph-analyzer',
        destination: '/database/advanced-algorithms/utilize-networkx',
        permanent: true
      },
      {
        source: '/memgraph/reference-overview/networkx/wcc',
        destination: '/database/advanced-algorithms/utilize-networkx',
        permanent: true
      },
      {
        source: '/memgraph/reference-overview/networkx/nxalg',
        destination: '/database/advanced-algorithms/utilize-networkx',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/networkx',
        destination: '/database/advanced-algorithms/utilize-networkx',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/networkx/graph-analyzer',
        destination: '/database/advanced-algorithms/utilize-networkx',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/networkx/nxalg',
        destination: '/database/advanced-algorithms/utilize-networkx',
        permanent: true
      },
      {
        source: '/memgraph/database-functionalities/networkx',
        destination: '/database/advanced-algorithms/utilize-networkx',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides-overview/query-memgraph-programmatically',
        destination: '/database/client-libraries',
        permanent: true
      },
      {
        source: '/memgraph/getting-started/connecting-applications',
        destination: '/database/client-libraries',
        permanent: true
      },
      {
        source: '/memgraph/connect-to-memgraph/methods/drivers',
        destination: '/database/client-libraries',
        permanent: true
      },
      {
        source: '/memgraph/getting-started/connecting-applications/c-sharp',
        destination: '/database/client-libraries/c-sharp',
        permanent: true
      },
      {
        source: '/memgraph/connect-to-memgraph/methods/building-applications/c-sharp',
        destination: '/database/client-libraries/c-sharp',
        permanent: true
      },
      {
        source: '/memgraph/getting-started/connecting-applications/go',
        destination: '/database/client-libraries/go',
        permanent: true
      },
      {
        source: '/memgraph/connect-to-memgraph/methods/building-applications/go',
        destination: '/database/client-libraries/go',
        permanent: true
      },
      {
        source: '/memgraph/getting-started/connecting-applications/java',
        destination: '/database/client-libraries/java',
        permanent: true
      },
      {
        source: '/memgraph/connect-to-memgraph/methods/building-applications/java',
        destination: '/database/client-libraries/java',
        permanent: true
      },
      {
        source: '/memgraph/getting-started/connecting-applications/javascript',
        destination: '/database/client-libraries/javascript',
        permanent: true
      },
      {
        source: '/memgraph/connect-to-memgraph/methods/building-applications/javascript',
        destination: '/database/client-libraries/javascript',
        permanent: true
      },
      {
        source: '/memgraph/connect-to-memgraph/methods/building-applications/nodejs',
        destination: '/database/client-libraries/nodejs',
        permanent: true
      },
      {
        source: '/memgraph/getting-started/connecting-applications/php',
        destination: '/database/client-libraries/php',
        permanent: true
      },
      {
        source: '/memgraph/connect-to-memgraph/methods/building-applications/php',
        destination: '/database/client-libraries/php',
        permanent: true
      },
      {
        source: '/memgraph/getting-started/connecting-applications/python',
        destination: '/database/client-libraries/python',
        permanent: true
      },
      {
        source: '/memgraph/connect-to-memgraph/methods/building-applications/python',
        destination: '/database/client-libraries/python',
        permanent: true
      },
      {
        source: '/memgraph/getting-started/connecting-applications/rust',
        destination: '/database/client-libraries/rust',
        permanent: true
      },
      {
        source: '/memgraph/connect-to-memgraph/methods/building-applications/rust',
        destination: '/database/client-libraries/rust',
        permanent: true
      },
      {
        source: '/memgraph/reference-overview/audit-log',
        destination: '/database/database-management/logs',
        permanent: true
      },
      {
        source: '/memgraph/reference-overview/auth-module',
        destination: '/database/database-management/authentication-and-authorization/auth-system-integrations',
        permanent: true
      },
      {
        source: '/memgraph/reference-overview/configuration',
        destination: '/database/database-management/configuration',
        permanent: true
      },
      {
        source: '/memgraph/database-functionalities/backup',
        destination: '/database/fundamentals/data-durability',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides-overview/manage-users-using-ldap',
        destination: '/database/database-management/authentication-and-authorization/auth-system-integrations',
        permanent: true
      },
      {
        source: '/memgraph/reference-overview/ldap-security',
        destination: '/database/database-management/authentication-and-authorization/auth-system-integrations',
        permanent: true
      },
      {
        source: '/memgraph/database-functionalities/manage-users-using-ldap',
        destination: '/database/database-management/authentication-and-authorization/auth-system-integrations',
        permanent: true
      },
      {
        source: '/memgraph/concepts-overview/replication',
        destination: '/database/database-management/clustering/replication',
        permanent: true
      },
      {
        source: '/memgraph/database-functionalities/replication',
        destination: '/database/database-management/clustering/replication',
        permanent: true
      },
      {
        source: '/memgraph/concepts/replication',
        destination: '/database/database-management/clustering/replication',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides-overview/manage-user-privileges',
        destination: '/database/database-management/authentication-and-authorization/role-based-access-control',
        permanent: true
      },
      {
        source: '/memgraph/reference-overview/security',
        destination: '/database/database-management/authentication-and-authorization/role-based-access-control',
        permanent: true
      },
      {
        source: '/memgraph/database-functionalities/manage-user-privileges',
        destination: '/database/database-management/authentication-and-authorization/role-based-access-control',
        permanent: true
      },
      {
        source: '/memgraph/reference-overview/query-modules/c-api',
        destination: '/database/custom-query-modules/c/c-api',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/query-modules/c-api',
        destination: '/database/custom-query-modules/c/c-api',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/query-modules/api/c-api/classes/mgp_date_parameters',
        destination: '/database/custom-query-modules/c/c-api',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/query-modules/api/c-api/classes/mgp_duration_parameters',
        destination: '/database/custom-query-modules/c/c-api',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/query-modules/api/c-api/classes/mgp_edge_id',
        destination: '/database/custom-query-modules/c/c-api',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/query-modules/api/c-api/classes/mgp_edge_type',
        destination: '/database/custom-query-modules/c/c-api',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/query-modules/api/c-api/classes/mgp_label',
        destination: '/database/custom-query-modules/c/c-api',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/query-modules/api/c-api/classes/mgp_local_date_time_parameters',
        destination: '/database/custom-query-modules/c/c-api',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/query-modules/api/c-api/classes/mgp_local_time_parameters',
        destination: '/database/custom-query-modules/c/c-api',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/query-modules/api/c-api/classes/mgp_property',
        destination: '/database/custom-query-modules/c/c-api',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/query-modules/api/c-api/classes/mgp_vertex_id',
        destination: '/database/custom-query-modules/c/c-api',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides-overview/load-query-modules',
        destination: '/database/custom-query-modules/manage-query-modules',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides-overview/call-query-module-procedures',
        destination: '/database/custom-query-modules/manage-query-modules',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides-overview/implement-query-modules',
        destination: '/database/custom-query-modules/manage-query-modules',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides-overview/use-and-implement-query-modules',
        destination: '/database/custom-query-modules/manage-query-modules',
        permanent: true
      },
      {
        source: '/memgraph/database-functionalities/query-modules/load-call-query-modules',
        destination: '/database/custom-query-modules/manage-query-modules',
        permanent: true
      },
      {
        source: '/memgraph/database-functionalities/query-modules',
        destination: '/database/custom-query-modules/manage-query-modules',
        permanent: true
      },
      {
        source: '/memgraph/database-functionalities/query-modules/implement-query-modules',
        destination: '/database/custom-query-modules/manage-query-modules',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides/query-modules/implement-query-modules',
        destination: '/database/custom-query-modules/manage-query-modules',
        permanent: true
      },
      {
        source: '/memgraph/reference-overview/query-modules/python-api',
        destination: '/database/custom-query-modules/python/python-api',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/query-modules/python-api',
        destination: '/database/custom-query-modules/python/python-api',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides-overview/import-data',
        destination: '/database/data-migration',
        permanent: true
      },
      {
        source: '/memgraph/database-functionalities/import-data',
        destination: '/database/data-migration',
        permanent: true
      },
      {
        source: '/memgraph/import-data/csv/overview',
        destination: '/database/data-migration',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/import-data/overview',
        destination: '/database/data-migration',
        permanent: true
      },
      {
        source: '/memgraph/import-data/csv/csv-import-tool',
        destination: '/database/data-migration/csv',
        permanent: true
      },
      {
        source: '/memgraph/import-data/csv-import-tool',
        destination: '/database/data-migration/csv',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/import-data/csv-import-tool',
        destination: '/database/data-migration/csv',
        permanent: true
      },
      {
        source: '/memgraph/import-data/csv/load-csv-clause',
        destination: '/database/data-migration/csv',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/import-data/load-csv-clause',
        destination: '/database/data-migration/csv',
        permanent: true
      },
      {
        source: '/memgraph/import-data/cypherl',
        destination: '/database/data-migration/cypherl',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/import-data/cypherl',
        destination: '/database/data-migration/cypherl',
        permanent: true
      },
      {
        source: '/memgraph/import-data/load-json',
        destination: '/database/data-migration/json',
        permanent: true
      },
      {
        source: '/memgraph/import-data/json/load-json',
        destination: '/database/data-migration/json',
        permanent: true
      },
      {
        source: '/memgraph/database-functionalities/streams/kafka-streams',
        destination: '/database/data-migration/data-streams',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides/streams/kafka/kafka-streams',
        destination: '/database/data-migration/data-streams',
        permanent: true
      },
      {
        source: '/memgraph/database-functionalities/streams/kafka/kafka-streams',
        destination: '/database/data-migration/data-streams',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides/streams/pulsar/pulsar-streams',
        destination: '/database/data-migration/data-streams',
        permanent: true
      },
      {
        source: '/memgraph/database-functionalities/streams/pulsar/pulsar-streams',
        destination: '/database/data-migration/data-streams',
        permanent: true
      },
      {
        source: '/memgraph/import-data/kafka',
        destination: '/database/data-migration/data-streams',
        permanent: true
      },
      {
        source: '/memgraph/import-data/kafka/overview',
        destination: '/database/data-migration/data-streams',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides/streams/kafka/connect-to-stream-from-lab',
        destination: '/database/memgraph-lab/features/streams',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides/streams/kafka/implement-transformation-module',
        destination: '/database/data-migration/data-streams/transformation-modules',
        permanent: true
      },
      {
        source: '/memgraph/database-functionalities/streams/kafka/implement-transformation-module',
        destination: '/database/data-migration/data-streams/transformation-modules',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides/streams/pulsar/implement-transformation-module',
        destination: '/database/data-migration/data-streams/transformation-modules',
        permanent: true
      },
      {
        source: '/memgraph/database-functionalities/streams/pulsar/implement-transformation-module',
        destination: '/database/data-migration/data-streams/transformation-modules',
        permanent: true
      },
      {
        source: '/memgraph/database-functionalities/streams/implement-transformation-module',
        destination: '/database/data-migration/data-streams/transformation-modules',
        permanent: true
      },
      {
        source: '/memgraph/import-data/kafka/json',
        destination: '/database/data-migration/data-streams/transformation-modules/python-api',
        permanent: true
      },
      {
        source: '/memgraph/import-data/kafka/avro',
        destination: '/database/data-migration/data-streams/transformation-modules/python-api',
        permanent: true
      },
      {
        source: '/memgraph/import-data/kafka/protobuf',
        destination: '/database/data-migration/data-streams/transformation-modules/python-api',
        permanent: true
      },
      {
        source: '/memgraph-lab/style_script',
        destination: '/database/memgraph-lab',
        permanent: true
      },
      {
        source: '/memgraph-lab/style-script/quick-start',
        destination: '/database/memgraph-lab',
        permanent: true
      },
      {
        source: '/memgraph-lab/how_to_install_memgraph_lab_on_macos',
        destination: '/database/memgraph-lab',
        permanent: true
      },
      {
        source: '/memgraph-lab/installation/overview',
        destination: '/database/memgraph-lab',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides-overview/enforce-constraints',
        destination: '/database/fundamentals/constraints',
        permanent: true
      },
      {
        source: '/memgraph/database-functionalities/constraints/existence-constraint',
        destination: '/database/fundamentals/constraints',
        permanent: true
      },
      {
        source: '/memgraph/database-functionalities/constraints/uniqueness-constraint',
        destination: '/database/fundamentals/constraints',
        permanent: true
      },
      {
        source: '/memgraph/reference-overview/indexing',
        destination: '/database/fundamentals/indexes',
        permanent: true
      },
      {
        source: '/memgraph/concepts-overview/indexing',
        destination: '/database/fundamentals/indexes',
        permanent: true
      },
      {
        source: '/memgraph/concepts/indexing',
        destination: '/database/fundamentals/indexes',
        permanent: true
      },
      {
        source: '/memgraph/concepts-overview/storage',
        destination: '/database/fundamentals/storage-memory-usage',
        permanent: true
      },
      {
        source: '/memgraph/concepts/storage',
        destination: '/database/fundamentals/storage-memory-usage',
        permanent: true
      },
      {
        source: '/memgraph/database-functionalities/memory-control',
        destination: '/database/fundamentals/storage-memory-usage',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides/memory-control',
        destination: '/database/fundamentals/storage-memory-usage',
        permanent: true
      },
      {
        source: '/memgraph/concepts/telemetry',
        destination: '/database/fundamentals/telemetry',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/isolation-levels',
        destination: '/database/fundamentals/transactions',
        permanent: true
      },
      {
        source: '/memgraph/database-functionalities/triggers',
        destination: '/database/fundamentals/triggers',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides/triggers',
        destination: '/database/fundamentals/triggers',
        permanent: true
      },
      {
        source: '/memgraph/introduction',
        destination: '/database/getting-started',
        permanent: true
      },
      {
        source: '/memgraph/overview',
        destination: '/database/getting-started',
        permanent: true
      },
      {
        source: '/memgraph/quick-start',
        destination: '/database/getting-started',
        permanent: true
      },
      {
        source: '/memgraph/getting-started',
        destination: '/database/getting-started',
        permanent: true
      },
      {
        source: '/memgraph/connect-to-memgraph/methods/mgconsole',
        destination: '/database/getting-started/cli',
        permanent: true
      },
      {
        source: '/memgraph/reference-guide/temporal-types',
        destination: '/database/fundamentals/data-types',
        permanent: true
      },
      {
        source: '/memgraph/getting-started/installation/docker-installation',
        destination: '/database/getting-started/install-memgraph',
        permanent: true
      },
      {
        source: '/memgraph/getting-started/installation',
        destination: '/database/getting-started/install-memgraph',
        permanent: true
      },
      {
        source: '/memgraph/getting-started/installation/debian-installation',
        destination: '/database/getting-started/install-memgraph/linux',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides-overview/work-with-docker',
        destination: '/database/deployment/environments/docker',
        permanent: true
      },
      {
        source: '/memgraph/database-functionalities/work-with-docker',
        destination: '/database/getting-started/install-memgraph/docker',
        permanent: true
      },
      {
        source: '/memgraph/how-to-work-with-docker',
        destination: '/database/deployment/environments/docker',
        permanent: true
      },
      {
        source: '/memgraph/getting-started/installation/rpm-installation',
        destination: '/database/getting-started/install-memgraph',
        permanent: true
      },
      {
        source: '/memgraph/getting-started/installation/wsl-installation',
        destination: '/database/getting-started/install-memgraph/wsl',
        permanent: true
      },
      {
        source: '/memgraph/getting-help/getting-help',
        destination: '/database/help-center',
        permanent: true
      },
      {
        source: '/mage/getting-help',
        destination: '/database/help-center',
        permanent: true
      },
      {
        source: '/memgraph/faq',
        destination: '/database/help-center/faq',
        permanent: true
      },
      {
        source: '/memgraph/getting-help/faq',
        destination: '/database/help-center/faq',
        permanent: true
      },
      {
        source: '/mage/faq',
        destination: '/database/help-center/faq',
        permanent: true
      },
      {
        source: '/memgraph/open-cypher',
        destination: '/database/querying',
        permanent: true
      },
      {
        source: '/memgraph/open-cypher/clauses',
        destination: '/database/querying/clauses',
        permanent: true
      },
      {
        source: '/memgraph/open-cypher/clauses/create',
        destination: '/database/querying/clauses/create',
        permanent: true
      },
      {
        source: '/memgraph/open-cypher/clauses/delete',
        destination: '/database/querying/clauses/delete',
        permanent: true
      },
      {
        source: '/memgraph/open-cypher/clauses/match',
        destination: '/database/querying/clauses/match',
        permanent: true
      },
      {
        source: '/memgraph/open-cypher/clauses/merge',
        destination: '/database/querying/clauses/merge',
        permanent: true
      },
      {
        source: '/memgraph/open-cypher/clauses/optional-match',
        destination: '/database/querying/clauses/optional-match',
        permanent: true
      },
      {
        source: '/memgraph/open-cypher/clauses/remove',
        destination: '/database/querying/clauses/remove',
        permanent: true
      },
      {
        source: '/memgraph/open-cypher/clauses/return',
        destination: '/database/querying/clauses/return',
        permanent: true
      },
      {
        source: '/memgraph/open-cypher/clauses/set',
        destination: '/database/querying/clauses/set',
        permanent: true
      },
      {
        source: '/memgraph/open-cypher/clauses/union',
        destination: '/database/querying/clauses/union',
        permanent: true
      },
      {
        source: '/memgraph/open-cypher/clauses/unwind',
        destination: '/database/querying/clauses/unwind',
        permanent: true
      },
      {
        source: '/memgraph/open-cypher/clauses/where',
        destination: '/database/querying/clauses/where',
        permanent: true
      },
      {
        source: '/memgraph/open-cypher/clauses/with',
        destination: '/database/querying/clauses/with',
        permanent: true
      },
      {
        source: '/memgraph/reference-overview/writing-new-data',
        destination: '/database/querying/create-graph-objects',
        permanent: true
      },
      {
        source: '/memgraph/reference-overview/reading-and-writing',
        destination: '/database/querying/create-graph-objects',
        permanent: true
      },
      {
        source: '/cypher-manual/writing-new-data',
        destination: '/database/querying/create-graph-objects',
        permanent: true
      },
      {
        source: '/cypher-manual/reading-and-writing',
        destination: '/database/querying/create-graph-objects',
        permanent: true
      },
      {
        source: '/memgraph/reference-overview/differences',
        destination: '/database/querying/differences-in-cypher-implementations',
        permanent: true
      },
      {
        source: '/cypher-manual/differences/patterns-in-expressions',
        destination: '/database/querying/differences-in-cypher-implementations',
        permanent: true
      },
      {
        source: '/memgraph/tutorials-overview/analyzing-ted-talks',
        destination: '/database/querying/exploring-datasets/analyzing-ted-talks',
        permanent: true
      },
      {
        source: '/memgraph/tutorials-overview/backpacking-through-europe',
        destination: '/database/querying/exploring-datasets/backpacking-through-europe',
        permanent: true
      },
      {
        source: '/memgraph/tutorials-overview/exploring-the-european-road-network',
        destination: '/database/querying/exploring-datasets/exploring-the-european-road-network',
        permanent: true
      },
      {
        source: '/memgraph/tutorials-overview/football-transfers',
        destination: '/database/querying/exploring-datasets/football-transfers',
        permanent: true
      },
      {
        source: '/memgraph/tutorials-overview/graphing-the-premier-league',
        destination: '/database/querying/exploring-datasets/graphing-the-premier-league',
        permanent: true
      },
      {
        source: '/memgraph/tutorials-overview/marvel-universe',
        destination: '/database/querying/exploring-datasets/marvel-universe',
        permanent: true
      },
      {
        source: '/memgraph/tutorials-overview/movie-recommendation',
        destination: '/database/querying/exploring-datasets/movie-recommendation',
        permanent: true
      },
      {
        source: '/memgraph/reference-overview/other-features',
        destination: '/database/querying/expressions',
        permanent: true
      },
      {
        source: '/memgraph/open-cypher/functions',
        destination: '/database/querying/functions',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides-overview/explain-profile',
        destination: '/database/querying/clauses/explain',
        permanent: true
      },
      {
        source: '/memgraph/database-functionalities/inspecting-queries',
        destination: '/database/querying/clauses/explain',
        permanent: true
      },
      {
        source: '/memgraph/database-functionalities/profiling-queries',
        destination: '/database/querying/best-practices#profiling-queries',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides/inspecting-queries',
        destination: '/database/querying/clauses/explain',
        permanent: true
      },
      {
        source: '/memgraph/how-to-guides/profiling-queries',
        destination: '/database/querying/best-practices#profiling-queries',
        permanent: true
      },
      {
        source: '/memgraph/reference-overview/reading-existing-data',
        destination: '/database/querying/read-and-modify-data',
        permanent: true
      },
      {
        source: '/mage/applications/bioinformatics-application',
        destination: 'https://memgraph.com/use-cases',
        permanent: true
      },
      {
        source: '/mage/applications/computer-security-application',
        destination: 'https://memgraph.com/use-cases',
        permanent: true
      },
      {
        source: '/mage/applications/drug-discovery-application',
        destination: 'https://memgraph.com/use-cases',
        permanent: true
      },
      {
        source: '/mage/applications/finance-application',
        destination: 'https://memgraph.com/use-cases',
        permanent: true
      },
      {
        source: '/mage/applications/knowledge-graph-application',
        destination: 'https://memgraph.com/use-cases',
        permanent: true
      },
      {
        source: '/mage/applications/power-grids-application',
        destination: 'https://memgraph.com/use-cases',
        permanent: true
      },
      {
        source: '/mage/applications/process-engineering-application',
        destination: 'https://memgraph.com/use-cases',
        permanent: true
      },
      {
        source: '/mage/applications/retail-application',
        destination: 'https://memgraph.com/use-cases',
        permanent: true
      },
      {
        source: '/mage/applications/social-media-application',
        destination: 'https://memgraph.com/use-cases',
        permanent: true
      },
      {
        source: '/mage/applications/telecommunication-application',
        destination: 'https://memgraph.com/use-cases',
        permanent: true
      },
      {
        source: '/mage/applications/transportation-application',
        destination: 'https://memgraph.com/use-cases',
        permanent: true
      },
      //END Old Docusarus redirects
      //START GQLAlchemy redirects
      {
        source: '/gqlalchemy/how-to-guides/networkx',
        destination: 'https://memgraph.github.io/gqlalchemy/how-to-guides/translators/import-python-graphs/',
        permanent: true
      },
      {
        source: '/gqlalchemy',
        destination: 'https://memgraph.github.io/gqlalchemy/',
        permanent: true
      },
      {
        source: '/gqlalchemy/changelog',
        destination: 'https://memgraph.github.io/gqlalchemy/changelog/',
        permanent: true
      },
      {
        source: '/gqlalchemy/how-to-guides',
        destination: 'https://memgraph.github.io/gqlalchemy/how-to-guides/overview/',
        permanent: true
      },
      {
        source: '/gqlalchemy/how-to-guides/custom-file-system-importer',
        destination: 'https://memgraph.github.io/gqlalchemy/how-to-guides/loaders/make-a-custom-file-system-importer/',
        permanent: true
      },
      {
        source: '/gqlalchemy/how-to-guides/export-python-graphs',
        destination: 'https://memgraph.github.io/gqlalchemy/how-to-guides/translators/export-python-graphs/',
        permanent: true
      },
      {
        source: '/gqlalchemy/how-to-guides/import-python-graphs',
        destination: 'https://memgraph.github.io/gqlalchemy/how-to-guides/translators/import-python-graphs/',
        permanent: true
      },
      {
        source: '/gqlalchemy/how-to-guides/memgraph-binary-instance',
        destination: 'https://memgraph.github.io/gqlalchemy/how-to-guides/instance-runner/memgraph-binary-instance/',
        permanent: true
      },
      {
        source: '/gqlalchemy/how-to-guides/memgraph-docker-instance',
        destination: 'https://memgraph.github.io/gqlalchemy/how-to-guides/instance-runner/memgraph-docker-instance/',
        permanent: true
      },
      {
        source: '/gqlalchemy/how-to-guides/ogm',
        destination: 'https://memgraph.github.io/gqlalchemy/how-to-guides/ogm/',
        permanent: true
      },
      {
        source: '/gqlalchemy/how-to-guides/on-disk-storage',
        destination: 'https://memgraph.github.io/gqlalchemy/how-to-guides/on-disk-storage/on-disk-storage/',
        permanent: true
      },
      {
        source: '/gqlalchemy/how-to-guides/query-builder',
        destination: 'https://memgraph.github.io/gqlalchemy/how-to-guides/query-builder/',
        permanent: true
      },
      {
        source: '/gqlalchemy/how-to-guides/query-builder/graph-projection',
        destination: 'https://memgraph.github.io/gqlalchemy/how-to-guides/query-builder/graph-projection/',
        permanent: true
      },
      {
        source: '/gqlalchemy/how-to-guides/streams/manage-kafka-streams',
        destination: 'https://memgraph.github.io/gqlalchemy/how-to-guides/streams/kafka-streams/',
        permanent: true
      },
      {
        source: '/gqlalchemy/how-to-guides/streams/manage-pulsar-streams',
        destination: 'https://memgraph.github.io/gqlalchemy/how-to-guides/streams/pulsar-streams/',
        permanent: true
      },
      {
        source: '/gqlalchemy/how-to-guides/table-to-graph-importer',
        destination: 'https://memgraph.github.io/gqlalchemy/how-to-guides/loaders/import-table-data-to-graph-database/',
        permanent: true
      },
      {
        source: '/gqlalchemy/how-to-guides/triggers',
        destination: 'https://memgraph.github.io/gqlalchemy/how-to-guides/triggers/triggers/',
        permanent: true
      },
      {
        source: '/gqlalchemy/import-data',
        destination: 'https://memgraph.github.io/gqlalchemy/import-data/',
        permanent: true
      },
      {
        source: '/gqlalchemy/installation',
        destination: 'https://memgraph.github.io/gqlalchemy/installation/',
        permanent: true
      },
      {
        source: '/gqlalchemy/reference',
        destination: 'https://memgraph.github.io/gqlalchemy/reference/gqlalchemy/overview/',
        permanent: true
      },
      {
        source: '/gqlalchemy/reference/connection',
        destination: 'https://memgraph.github.io/gqlalchemy/reference/gqlalchemy/connection/',
        permanent: true
      },
      {
        source: '/gqlalchemy/reference/disk_storage',
        destination: 'https://memgraph.github.io/gqlalchemy/reference/gqlalchemy/disk_storage/',
        permanent: true
      },
      {
        source: '/gqlalchemy/reference/exceptions',
        destination: 'https://memgraph.github.io/gqlalchemy/reference/gqlalchemy/exceptions/',
        permanent: true
      },
      {
        source: '/gqlalchemy/reference/graph_algorithms/integrated_algorithms',
        destination: 'https://memgraph.github.io/gqlalchemy/reference/gqlalchemy/graph_algorithms/integrated_algorithms/',
        permanent: true
      },
      {
        source: '/gqlalchemy/reference/graph_algorithms/query_builder',
        destination: 'https://memgraph.github.io/gqlalchemy/reference/gqlalchemy/graph_algorithms/query_builder/',
        permanent: true
      },
      {
        source: '/gqlalchemy/reference/graph_algorithms/query_modules',
        destination: 'https://memgraph.github.io/gqlalchemy/reference/gqlalchemy/graph_algorithms/query_modules/',
        permanent: true
      },
      {
        source: '/gqlalchemy/reference/instance_runner',
        destination: 'https://memgraph.github.io/gqlalchemy/reference/gqlalchemy/instance_runner/',
        permanent: true
      },
      {
        source: '/gqlalchemy/reference/models',
        destination: 'https://memgraph.github.io/gqlalchemy/reference/gqlalchemy/models/',
        permanent: true
      },
      {
        source: '/gqlalchemy/reference/query_builders/declarative_base',
        destination: 'https://memgraph.github.io/gqlalchemy/reference/gqlalchemy/query_builders/declarative_base/',
        permanent: true
      },
      {
        source: '/gqlalchemy/reference/query_builders/memgraph_query_builder',
        destination: 'https://memgraph.github.io/gqlalchemy/reference/gqlalchemy/query_builders/memgraph_query_builder/',
        permanent: true
      },
      {
        source: '/gqlalchemy/reference/transformations',
        destination: 'https://memgraph.github.io/gqlalchemy/reference/gqlalchemy/overview/',
        permanent: true
      },
      {
        source: '/gqlalchemy/reference/transformations/export/graph_transporter',
        destination: 'https://memgraph.github.io/gqlalchemy/reference/gqlalchemy/transformations/export/graph_transporter/',
        permanent: true
      },
      {
        source: '/gqlalchemy/reference/transformations/export/transporter',
        destination: 'https://memgraph.github.io/gqlalchemy/reference/gqlalchemy/transformations/export/transporter/',
        permanent: true
      },
      {
        source: '/gqlalchemy/reference/transformations/importing/graph_importer',
        destination: 'https://memgraph.github.io/gqlalchemy/reference/gqlalchemy/transformations/importing/graph_importer/',
        permanent: true
      },
      {
        source: '/gqlalchemy/reference/transformations/importing/loaders',
        destination: 'https://memgraph.github.io/gqlalchemy/reference/gqlalchemy/transformations/importing/loaders/',
        permanent: true
      },
      {
        source: '/gqlalchemy/reference/transformations/translators/dgl_translator',
        destination: 'https://memgraph.github.io/gqlalchemy/reference/gqlalchemy/transformations/translators/dgl_translator/',
        permanent: true
      },
      {
        source: '/gqlalchemy/reference/transformations/translators/nx_translator',
        destination: 'https://memgraph.github.io/gqlalchemy/reference/gqlalchemy/transformations/translators/nx_translator/',
        permanent: true
      },
      {
        source: '/gqlalchemy/reference/transformations/translators/pyg_translator',
        destination: 'https://memgraph.github.io/gqlalchemy/reference/gqlalchemy/transformations/translators/pyg_translator/',
        permanent: true
      },
      {
        source: '/gqlalchemy/reference/transformations/translators/translator',
        destination: 'https://memgraph.github.io/gqlalchemy/reference/gqlalchemy/transformations/translators/translator/',
        permanent: true
      },
      {
        source: '/gqlalchemy/reference/utilities',
        destination: 'https://memgraph.github.io/gqlalchemy/reference/gqlalchemy/utilities/',
        permanent: true
      },
      {
        source: '/gqlalchemy/reference/vendors/database_client',
        destination: 'https://memgraph.github.io/gqlalchemy/reference/gqlalchemy/vendors/database_client/',
        permanent: true
      },
      {
        source: '/gqlalchemy/reference/vendors/memgraph',
        destination: 'https://memgraph.github.io/gqlalchemy/reference/gqlalchemy/vendors/memgraph/',
        permanent: true
      },
      {
        source: '/gqlalchemy/reference/vendors/neo4j',
        destination: 'https://memgraph.github.io/gqlalchemy/reference/gqlalchemy/vendors/neo4j/',
        permanent: true
      },
      {
        source: '/gqlalchemy/under-the-hood',
        destination: 'https://memgraph.github.io/gqlalchemy/under-the-hood/overview/',
        permanent: true
      },
      {
        source: '/gqlalchemy/under-the-hood/python-graph-translators',
        destination: 'https://memgraph.github.io/gqlalchemy/under-the-hood/python-graph-translators/',
        permanent: true
      },
      {
        source: '/gqlalchemy/how-to-guides/query-builder/create-nodes-relationships',
        destination: 'https://memgraph.github.io/gqlalchemy/how-to-guides/query-builder/',
        permanent: true
      },
      {
        source: '/gqlalchemy/how-to-guides/query-builder/return-results',
        destination: 'https://memgraph.github.io/gqlalchemy/how-to-guides/query-builder/',
        permanent: true
      },
      {
        source: '/gqlalchemy/how-to-guides/ogm/map-nodes-and-relationships',
        destination: 'https://memgraph.github.io/gqlalchemy/how-to-guides/ogm/',
        permanent: true
      },
      //END GQLAlchemy redirects
      //START 404 links redirects
      {
        source: '/memgraph/latest',
        destination: '/',
        permanent: true
      },
      {
        source: '/memgraph/1.3.0/concepts/graph-algorithms',
        destination: '/database/advanced-algorithms/deep-path-traversal',
        permanent: true
      },
      {
        source: '/memgraph/1.3.0/reference-guide/security',
        destination: '/database/database-management/authentication-and-authorization/role-based-access-control',
        permanent: true
      },
      {
        source: '/memgraph/1.6.1/database-functionalities/replication',
        destination: '/database/database-management/clustering/replication',
        permanent: true
      },
      {
        source: '/memgraph/1.6.1/macos-installation-troubleshooting',
        destination: '/database/getting-started/install-memgraph/docker',
        permanent: true
      },
      {
        source: '/memgraph/2.0.0/macos-installation-troubleshooting',
        destination: '/database/getting-started/install-memgraph/docker',
        permanent: true
      },
      {
        source: '/memgraph/2.0.0/reference-guide/security',
        destination: '/database/database-management/authentication-and-authorization/role-based-access-control',
        permanent: true
      },
      {
        source: '/memgraph/2.0.1/import-data',
        destination: '/database/data-migration',
        permanent: true
      },
      {
        source: '/memgraph/2.1.0/database-functionalities/streams/pulsar/pulsar-streams',
        destination: '/database/data-migration/data-streams',
        permanent: true
      },
      {
        source: '/memgraph/2.1.1/how-to-guides/streams/pulsar/implement-transformation-module',
        destination: '/database/data-migration/data-streams/transformation-modules',
        permanent: true
      },
      {
        source: '/memgraph/2.1.1/install-memgraph-on-linux-docker',
        destination: '/database/getting-started/install-memgraph/docker',
        permanent: true
      },
      {
        source: '/memgraph/2.1.1/reference-guide/query-modules/api/c-api/classes/mgp_duration_parameters',
        destination: '/database/custom-query-modules/c/c-api',
        permanent: true
      },
      {
        source: '/memgraph/2.10.0/reference-guide/runtime-settings',
        destination: '/database/database-management/enterprise-license',
        permanent: true
      },
      {
        source: '/memgraph/2.2.0/install-memgraph-on-windows-wsl',
        destination: '/database/getting-started/install-memgraph/wsl',
        permanent: true
      },
      {
        source: '/memgraph/2.2.1/install-memgraph-from-rpm',
        destination: '/database/getting-started/install-memgraph',
        permanent: true
      },
      {
        source: '/memgraph/2.3.0/reference-guide/query-modules/available-query-modules',
        destination: '/database/advanced-algorithms/available-algorithms',
        permanent: true
      },
      {
        source: '/memgraph/2.3.0/reference-guide/query-modules/implement-custom-query-modules/overview',
        destination: '/database/custom-query-modules',
        permanent: true
      },
      {
        source: '/memgraph/2.3.0/tutorials/football-transfers',
        destination: '/database/querying/exploring-datasets/football-transfers',
        permanent: true
      },
      {
        source: '/memgraph/2.3.1/installation',
        destination: '/database/getting-started/install-memgraph',
        permanent: true
      },
      {
        source: '/memgraph/2.3.1/reference-guide/audit-log',
        destination: '/database/database-management/logs',
        permanent: true
      },
      {
        source: '/memgraph/2.4.0/import-data/load-csv-clause',
        destination: '/database/data-migration/csv',
        permanent: true
      },
      {
        source: '/memgraph/2.4.0/reference-guide/enabling-enterprise',
        destination: '/database/database-management/enterprise-license',
        permanent: true
      },
      {
        source: '/memgraph/2.4.0/reference-guide/query-modules/load-call-query-modules',
        destination: '/database/custom-query-modules/manage-query-modules',
        permanent: true
      },
      {
        source: '/memgraph/2.4.1/tutorials/first-steps-with-memgraph',
        destination: '/database/getting-started',
        permanent: true
      },
      {
        source: '/memgraph/2.4.1/tutorials/got-deaths',
        destination: '/database/querying/exploring-datasets/got-deaths',
        permanent: true
      },
      {
        source: '/memgraph/2.4.1/tutorials/graph-modeling',
        destination: '/database/data-modeling',
        permanent: true
      },
      {
        source: '/memgraph/2.4.1/tutorials/understanding-music-with-modules',
        destination: '/database/advanced-algorithms/utilize-networkx',
        permanent: true
      },
      {
        source: '/memgraph/2.4.2/connect-to-memgraph/drivers',
        destination: '/database/client-libraries',
        permanent: true
      },
      {
        source: '/memgraph/2.4.0/connect-to-memgraph/drivers',
        destination: '/database/client-libraries',
        permanent: true
      },
      {
        source: '/memgraph/2.4.2/tutorials/understanding-music-with-modules',
        destination: '/database/advanced-algorithms/utilize-networkx',
        permanent: true
      },
      {
        source: '/memgraph/2.5.1/connect-to-memgraph/drivers/c-sharp',
        destination: '/database/client-libraries/c-sharp',
        permanent: true
      },
      {
        source: '/memgraph/2.5.2/reference-guide/replication',
        destination: '/database/database-management/clustering/replication',
        permanent: true
      },
      {
        source: '/memgraph/2.6.0/how-to-guides/create-backup',
        destination: '/database/fundamentals/data-durability',
        permanent: true
      },
      {
        source: '/memgraph/next/tutorials/backpacking-through-europe',
        destination: '/database/querying/exploring-datasets/backpacking-through-europe',
        permanent: true
      },
      {
        source: '/memgraph/1.5.0/getting-started/installation',
        destination: '/database/getting-started/install-memgraph',
        permanent: true
      },
      {
        source: '/mage/query-modules/python/pagerank',
        destination: '/database/advanced-algorithms/available-algorithms/pagerank',
        permanent: true
      },
      {
        source: '/v0.12.0/faq',
        destination: '/database/help-center/faq',
        permanent: true
      },
      {
        source: '/assets/images/font-awesome-locate-icon-442ffab31aeb6947abcbb224a144d7f8.png',
        destination: '/pages/data-visualization/style-your-graphs-in-memgraph-lab/font-awesome-locate-icon.png',
        permanent: true
      },
      {
        source: '/assets/images/font-awesome-node-style-c64d6fdff1db0392288d6c3e41420819.png',
        destination: '/pages/data-visualization/style-your-graphs-in-memgraph-lab/font-awesome-node-style.png',
        permanent: true
      },
      {
        source: '/assets/images/memgraph_lab_query_modules-e5619e8b4b458425c680c0ce3cefb22c.png',
        destination: '/pages/custom-query-modules/memgraph_lab_query_modules.png',
        permanent: true
      },
      {
        source: '/memgraph/next/how-to-guides/constraints/uniqueness-constraint',
        destination: '/database/fundamentals/constraints#uniqueness-constraint',
        permanent: true
      },
      {
        source: '/memgraph/1.5.0/getting-started/connecting-applications/python',
        destination: '/database/client-libraries/python',
        permanent: true
      },
      {
        source: '/memgraph-lab/how_to_install_memgraph_lab_on_macos)',
        destination: '/database/memgraph-lab',
        permanent: true
      },
      {
        source: '/memgraph/2.1.0/getting-started',
        destination: '/database/getting-started',
        permanent: true
      },
      //END 404 links redirects
      {
        source: '/configuration/exposing-system-metrics',
        destination: '/database/database-management/monitoring',
        permanent: true
      },
      {
        source: '/configuration/ldap-security',
        destination: '/database/database-management/authentication-and-authorization/auth-system-integrations',
        permanent: true
      },
      {
        source: '/memgraph/next/reference-guide/exposing-system-metrics',
        destination: '/database/database-management/monitoring',
        permanent: true
      },
      {
        source: '/advanced-algorithms/available-algorithms/schema',
        destination: '/database/querying/schema#schema-related-procedures',
        permanent: true
      },
      {
        source: '/help-center/errors/conflicting-transactions',
        destination: '/database/help-center/errors/transactions',
        permanent: true
      },
      {
        source: '/configuration/system-replication',
        destination: '/database/database-management/clustering/replication/system-replication',
        permanent: true
      },
      {
        source: '/querying/performance-optimization',
        destination: '/database/querying/best-practices',
        permanent: true
      },
      {
        source: '/getting-started/first-steps-with-memgraph',
        destination: '/database/getting-started',
        permanent: true
      },
      //START Config - Deployment redirects
      {
        source: '/configuration/audit-log',
        destination: '/database/database-management/logs',
        permanent: true
      },
      {
        source: '/configuration/auth-module',
        destination: '/database/database-management/authentication-and-authorization/auth-system-integrations',
        permanent: true
      },
      {
        source: '/configuration/configuration-settings',
        destination: '/database/database-management/configuration',
        permanent: true
      },
      {
        source: '/configuration/data-durability-and-backup',
        destination: '/database/fundamentals/data-durability',
        permanent: true
      },
      {
        source: '/database/database-management/enabling-memgraph-enterprise',
        destination: '/database/database-management/enterprise-license',
        permanent: true
      },
      {
        source: '/database/database-management/enabling-memgraph-enterprise.md',
        destination: '/database/database-management/enterprise-license.md',
        permanent: true
      },
      {
        source: '/database-management/enabling-memgraph-enterprise',
        destination: '/database/database-management/enterprise-license',
        permanent: true
      },
      {
        source: '/database-management/enabling-memgraph-enterprise.md',
        destination: '/database/database-management/enterprise-license.md',
        permanent: true
      },
      {
        source: '/configuration/enabling-memgraph-enterprise',
        destination: '/database/database-management/enterprise-license',
        permanent: true
      },
      {
        source: '/configuration/high-availability',
        destination: '/database/database-management/clustering/high-availability',
        permanent: true
      },
      {
        source: '/clustering/high-availability/setup-ha-cluster-k8s',
        destination: '/database/deployment/environments/kubernetes/ha-helm-chart',
        permanent: true
      },
      {
        source: '/database-management/clustering/high-availability/setup-ha-cluster-k8s',
        destination: '/database/deployment/environments/kubernetes/ha-helm-chart',
        permanent: true
      },
      {
        source: '/clustering/high-availability/setup-ha-cluster-docker',
        destination: '/database/deployment/environments/docker/ha-cluster',
        permanent: true
      },
      {
        source: '/clustering/high-availability/setup-ha-cluster-docker-compose',
        destination: '/database/deployment/environments/docker/ha-cluster-docker-compose',
        permanent: true
      },
      {
        source: '/database-management/clustering/high-availability/setup-ha-cluster-docker',
        destination: '/database/deployment/environments/docker/ha-cluster',
        permanent: true
      },
      {
        source: '/database-management/clustering/high-availability/setup-ha-cluster-docker-compose',
        destination: '/database/deployment/environments/docker/ha-cluster-docker-compose',
        permanent: true
      },
      {
        source: '/configuration/logs',
        destination: '/database/database-management/logs',
        permanent: true
      },
      {
        source: '/configuration/metadata',
        destination: '/database/database-management/query-metadata',
        permanent: true
      },
      {
        source: '/configuration/monitoring-server',
        destination: '/database/database-management/monitoring',
        permanent: true
      },
      {
        source: '/configuration/multi-tenancy',
        destination: '/database/database-management/multi-tenancy',
        permanent: true
      },
      {
        source: '/configuration/replication',
        destination: '/database/database-management/clustering/replication',
        permanent: true
      },
      {
        source: '/configuration/replication/system-replication',
        destination: '/database/database-management/clustering/replication/system-replication',
        permanent: true
      },
      {
        source: '/configuration/security',
        destination: '/database/database-management/authentication-and-authorization/role-based-access-control',
        permanent: true
      },
      {
        source: '/configuration/server-stats',
        destination: '/database/database-management/server-stats',
        permanent: true
      },
      {
        source: '/configuration/ssl-encryption',
        destination: '/database/database-management/ssl-encryption',
        permanent: true
      },
      {
        source: '/configuration/text-search',
        destination: '/database/querying/text-search',
        permanent: true
      },
      {
        source: '/configuration/system-configuration',
        destination: '/database/database-management/system-configuration',
        permanent: true
      },
      //END Config - Deployment redirects
      {
        source: '/advanced-algorithms/built-in-graph-algorithms',
        destination: '/database/advanced-algorithms/deep-path-traversal',
        permanent: true
      },
      {
        source: '/help-center/errors/serialization',
        destination: '/database/help-center/errors/transactions',
        permanent: true
      },
      {
        source: '/fundamentals/querying/schema',
        destination: '/database/querying/schema',
        permanent: true
      },
      {
        source: '/querying/getting-started/cli',
        destination: '/database/getting-started/cli',
        permanent: true
      },
      {
        source: '/memgraph/2.2.0/reference-guide/query-modules/implement-custom-query-modules/overview',
        destination: '/database/custom-query-modules',
        permanent: true
      },
      {
        source: '/getting-started/install-memgraph/rpm-package',
        destination: '/database/getting-started/install-memgraph',
        permanent: true
      },
      {
        source: '/fundamentals/graph-modeling',
        destination: '/database/data-modeling',
        permanent: true
      },
      {
        source: '/data-modeling/knowledge-graph',
        destination: '/database/data-modeling/modeling-guides/model-a-knowledge-graph',
        permanent: true
      },
      // START: NEW MEMGRAPH LAB REDIRECTS
      {
        source: '/data-streams/manage-streams-lab',
        destination: '/database/memgraph-lab/features/streams',
        permanent: true
      },
      {
        source: '/data-visualization/graph-style-script',
        destination: '/database/memgraph-lab/features/graph-style-script',
        permanent: true
      },
      {
        source: '/data-visualization/user-manual',
        destination: '/database/memgraph-lab/features',
        permanent: true
      },
      {
        source: '/data-visualization/user-manual/connection-types',
        destination: '/database/memgraph-lab/getting-started/connection-types',
        permanent: true
      },
      {
        source: '/data-visualization/user-manual/custom-base-path',
        destination: '/database/memgraph-lab/getting-started/installation-and-deployment#custom-base-path',
        permanent: true
      },
      {
        source: '/data-visualization/user-manual/custom-ssl-certificates',
        destination: '/database/memgraph-lab/getting-started/installation-and-deployment#custom-ssl-certificate',
        permanent: true
      },
      {
        source: '/data-visualization/user-manual/graph-style-script-sharing',
        destination: '/database/memgraph-lab/features/sharing-features#graph-style-script-sharing',
        permanent: true
      },
      {
        source: '/data-visualization/user-manual/query-sharing',
        destination: '/database/memgraph-lab/features/sharing-features#query-sharing',
        permanent: true
      },
      {
        source: '/data-visualization/user-manual/remote-storage',
        destination: '/database/memgraph-lab/features/sharing-features#remote-storage-1',
        permanent: true
      },
      {
        source: '/data-visualization/user-manual/graphchat',
        destination: '/database/memgraph-lab/features/graphchat',
        permanent: true
      },
      {
        source: '/data-visualization/user-manual/single-sign-on',
        destination: '/database/memgraph-lab/features/single-sign-on',
        permanent: true
      },
      {
        source: '/data-visualization/install-and-connect',
        destination: '/database/memgraph-lab/getting-started',
        permanent: true
      },
      {
        source: '/data-visualization/user-manual/csv-file-import',
        destination: '/database/memgraph-lab/features/csv-file-import',
        permanent: true
      },
      {
        source: '/data-visualization/graph-style-script/built-in-elements',
        destination: '/database/memgraph-lab/features/graph-style-script/built-in-elements',
        permanent: true
      },
      {
        source: '/data-visualization/graph-style-script/directive-properties',
        destination: '/database/memgraph-lab/features/graph-style-script/directive-properties',
        permanent: true
      },
      {
        source: '/data-visualization/style-your-graphs-in-memgraph-lab',
        destination: '/database/memgraph-lab/features/graph-style-script/style-your-graphs-in-memgraph-lab',
        permanent: true
      },
      {
        source: '/data-visualization/user-manual/query-execution',
        destination: '/database/memgraph-lab/querying',
        permanent: true
      },
      {
        source: '/ai-ecosystem/graphchat',
        destination: '/database/memgraph-lab/features/graphchat',
        permanent: true
      },
      {
        source: '/data-migration/migrate-from-neo4j-using-single-cypher-query',
        destination: '/database/data-migration/migrate-from-neo4j/using-single-cypher-query',
        permanent: true
      },

      

      // END: NEW MEMGRAPH LAB REDIRECTS
      {
        source: '/clustering.md',
        destination: '/database/database-management/clustering.md',
        permanent: true
      },
      {
        source: '/clustering',
        destination: '/database/database-management/clustering',
        permanent: true
      },
      {
        source: '/clustering/:path*',
        destination: '/database/database-management/clustering/:path*',
        permanent: true
      },
      {
        source: '/data-streams.md',
        destination: '/database/data-migration/data-streams.md',
        permanent: true
      },
      {
        source: '/data-streams',
        destination: '/database/data-migration/data-streams',
        permanent: true
      },
      {
        source: '/data-streams/:path*',
        destination: '/database/data-migration/data-streams/:path*',
        permanent: true
      },
      // Memgraph Database moved under /database (product tabs). These come last,
      // so the older redirects above still go straight to their new page.
      {
        source: '/memgraph',
        destination: '/database',
        permanent: true
      },
      {
        source: '/advanced-algorithms.md',
        destination: '/database/advanced-algorithms.md',
        permanent: true
      },
      {
        source: '/advanced-algorithms',
        destination: '/database/advanced-algorithms',
        permanent: true
      },
      {
        source: '/advanced-algorithms/:path*',
        destination: '/database/advanced-algorithms/:path*',
        permanent: true
      },
      {
        source: '/ai-ecosystem.md',
        destination: '/database/ai-ecosystem.md',
        permanent: true
      },
      {
        source: '/ai-ecosystem',
        destination: '/database/ai-ecosystem',
        permanent: true
      },
      {
        source: '/ai-ecosystem/:path*',
        destination: '/database/ai-ecosystem/:path*',
        permanent: true
      },
      {
        source: '/client-libraries.md',
        destination: '/database/client-libraries.md',
        permanent: true
      },
      {
        source: '/client-libraries',
        destination: '/database/client-libraries',
        permanent: true
      },
      {
        source: '/client-libraries/:path*',
        destination: '/database/client-libraries/:path*',
        permanent: true
      },
      {
        source: '/coming-soon.md',
        destination: '/database/coming-soon.md',
        permanent: true
      },
      {
        source: '/coming-soon',
        destination: '/database/coming-soon',
        permanent: true
      },
      {
        source: '/custom-query-modules.md',
        destination: '/database/custom-query-modules.md',
        permanent: true
      },
      {
        source: '/custom-query-modules',
        destination: '/database/custom-query-modules',
        permanent: true
      },
      {
        source: '/custom-query-modules/:path*',
        destination: '/database/custom-query-modules/:path*',
        permanent: true
      },
      {
        source: '/data-migration.md',
        destination: '/database/data-migration.md',
        permanent: true
      },
      {
        source: '/data-migration',
        destination: '/database/data-migration',
        permanent: true
      },
      {
        source: '/data-migration/:path*',
        destination: '/database/data-migration/:path*',
        permanent: true
      },
      {
        source: '/data-modeling.md',
        destination: '/database/data-modeling.md',
        permanent: true
      },
      {
        source: '/data-modeling',
        destination: '/database/data-modeling',
        permanent: true
      },
      {
        source: '/data-modeling/:path*',
        destination: '/database/data-modeling/:path*',
        permanent: true
      },
      {
        source: '/database-management.md',
        destination: '/database/database-management.md',
        permanent: true
      },
      {
        source: '/database-management',
        destination: '/database/database-management',
        permanent: true
      },
      {
        source: '/database-management/:path*',
        destination: '/database/database-management/:path*',
        permanent: true
      },
      {
        source: '/deployment.md',
        destination: '/database/deployment.md',
        permanent: true
      },
      {
        source: '/deployment',
        destination: '/database/deployment',
        permanent: true
      },
      {
        source: '/deployment/:path*',
        destination: '/database/deployment/:path*',
        permanent: true
      },
      {
        source: '/fundamentals.md',
        destination: '/database/fundamentals.md',
        permanent: true
      },
      {
        source: '/fundamentals',
        destination: '/database/fundamentals',
        permanent: true
      },
      {
        source: '/fundamentals/:path*',
        destination: '/database/fundamentals/:path*',
        permanent: true
      },
      {
        source: '/getting-started.md',
        destination: '/database/getting-started.md',
        permanent: true
      },
      {
        source: '/getting-started',
        destination: '/database/getting-started',
        permanent: true
      },
      {
        source: '/getting-started/:path*',
        destination: '/database/getting-started/:path*',
        permanent: true
      },
      {
        source: '/help-center.md',
        destination: '/database/help-center.md',
        permanent: true
      },
      {
        source: '/help-center',
        destination: '/database/help-center',
        permanent: true
      },
      {
        source: '/help-center/:path*',
        destination: '/database/help-center/:path*',
        permanent: true
      },
      {
        source: '/memgraph-agent.md',
        destination: '/database/memgraph-agent.md',
        permanent: true
      },
      {
        source: '/memgraph-agent',
        destination: '/database/memgraph-agent',
        permanent: true
      },
      {
        source: '/memgraph-lab.md',
        destination: '/database/memgraph-lab.md',
        permanent: true
      },
      {
        source: '/memgraph-lab',
        destination: '/database/memgraph-lab',
        permanent: true
      },
      {
        source: '/memgraph-lab/:path*',
        destination: '/database/memgraph-lab/:path*',
        permanent: true
      },
      {
        source: '/querying.md',
        destination: '/database/querying.md',
        permanent: true
      },
      {
        source: '/querying',
        destination: '/database/querying',
        permanent: true
      },
      {
        source: '/querying/:path*',
        destination: '/database/querying/:path*',
        permanent: true
      },
      {
        source: '/release-notes.md',
        destination: '/database/release-notes.md',
        permanent: true
      },
      {
        source: '/release-notes',
        destination: '/database/release-notes',
        permanent: true
      },
    ];
  },
});

