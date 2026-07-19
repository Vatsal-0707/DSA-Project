#include <iostream>
#include <map>
#include <vector>
#include <string>
#include <climits>
#include <algorithm>

using namespace std;

// ==============================
// Graph Class
// ==============================

class Graph
{
private:
    map<string, vector<pair<string, int>>> adjList;

public:
    void addEdge(string source, string destination, int distance)
    {
        adjList[source].push_back({destination, distance});
        adjList[destination].push_back({source, distance});
    }

    map<string, vector<pair<string, int>>> getGraph()
    {
        return adjList;
    }
};

// ==============================
// Dijkstra Algorithm Class
// ==============================

class Dijkstra
{
public:
    void shortestPath(Graph &graph, string source, string destination)
    {
        auto city = graph.getGraph();

        // Check if locations exist
        if (city.find(source) == city.end() || city.find(destination) == city.end())
        {
            cout << "Invalid Location";
            return;
        }

        map<string, int> distance;
        map<string, bool> visited;
        map<string, string> previous;

        // Initialize
        for (auto node : city)
        {
            distance[node.first] = INT_MAX;
            visited[node.first] = false;
            previous[node.first] = "";
        }

        distance[source] = 0;

        while (true)
        {
            string current = "";
            int minimumDistance = INT_MAX;

            // Find the unvisited node with minimum distance
            for (auto node : distance)
            {
                if (!visited[node.first] && node.second < minimumDistance)
                {
                    minimumDistance = node.second;
                    current = node.first;
                }
            }

            if (current == "")
                break;

            visited[current] = true;

            // Update neighboring nodes
            for (auto neighbour : city[current])
            {
                string nextCity = neighbour.first;
                int edgeWeight = neighbour.second;

                if (distance[current] != INT_MAX &&
                    distance[current] + edgeWeight < distance[nextCity])
                {
                    distance[nextCity] = distance[current] + edgeWeight;
                    previous[nextCity] = current;
                }
            }
        }

        if (distance[destination] == INT_MAX)
        {
            cout << "No Route Found";
            return;
        }

        // Build shortest path
        vector<string> path;

        string current = destination;

        while (current != "")
        {
            path.push_back(current);

            if (current == source)
                break;

            current = previous[current];
        }

        reverse(path.begin(), path.end());

        // Fare Calculation
        int fare = distance[destination] * 20;

        // Output (Node.js will read this)
        cout << "Shortest Route : ";

        for (int i = 0; i < path.size(); i++)
        {
            cout << path[i];

            if (i != path.size() - 1)
                cout << " -> ";
        }

        cout << endl;

        cout << "Distance : " << distance[destination] << " km" << endl;
        cout << "Fare : " << fare << endl;
    }
};

// ==============================
// Main Function
// ==============================

int main(int argc, char *argv[])
{
    // Command-line arguments:
    // argv[1] = Pickup
    // argv[2] = Destination

    if (argc != 3)
    {
        cout << "Usage: main.exe \"Pickup\" \"Destination\"";
        return 0;
    }

    string source = argv[1];
    string destination = argv[2];

    Graph city;

    city.addEdge("University", "Bus Stand", 4);
    city.addEdge("University", "Shopping Mall", 7);
    city.addEdge("Bus Stand", "Railway Station", 5);
    city.addEdge("Bus Stand", "Hospital", 8);
    city.addEdge("Shopping Mall", "Railway Station", 6);
    city.addEdge("Shopping Mall", "Hospital", 3);

    Dijkstra route;

    route.shortestPath(city, source, destination);

    return 0;
}