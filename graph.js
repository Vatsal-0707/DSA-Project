// Graph Representation using Adjacency List

const cityGraph = {

    "University": {
        "Bus Stand": 4,
        "Shopping Mall": 7
    },

    "Bus Stand": {
        "University": 4,
        "Railway Station": 5,
        "Hospital": 8
    },

    "Railway Station": {
        "Bus Stand": 5,
        "Shopping Mall": 6
    },

    "Shopping Mall": {
        "University": 7,
        "Railway Station": 6,
        "Hospital": 3
    },

    "Hospital": {
        "Bus Stand": 8,
        "Shopping Mall": 3
    }

};


// ============================
// Dijkstra Algorithm
// ============================

function dijkstra(graph, start, end){

    let distances = {};
    let visited = {};
    let previous = {};

    // Initialize

    for(let node in graph){

        distances[node] = Infinity;
        visited[node] = false;
        previous[node] = null;

    }

    distances[start] = 0;

    while(true){

        let current = null;

        let smallestDistance = Infinity;

        for(let node in distances){

            if(!visited[node] && distances[node] < smallestDistance){

                smallestDistance = distances[node];
                current = node;

            }

        }

        if(current === null){

            break;

        }

        visited[current] = true;

        for(let neighbor in graph[current]){

            let distance = graph[current][neighbor];

            let newDistance = distances[current] + distance;

            if(newDistance < distances[neighbor]){

                distances[neighbor] = newDistance;

                previous[neighbor] = current;

            }

        }

    }

    // Build Path

    let path = [];

    let temp = end;

    while(temp){

        path.unshift(temp);

        temp = previous[temp];

    }

    return {

        distance: distances[end],

        path: path

    };

}