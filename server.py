from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
import os

app = Flask(__name__, static_folder='dist', static_url_path='/')
CORS(app)  # Allow cross-origin requests regarding the React frontend

POSITION_FILE = os.path.join(os.path.dirname(__file__), 'Bayes-Swarm-P/BayesSwarm/position.txt')
MAP_FILE = os.path.join(os.path.dirname(__file__), 'Bayes-Swarm-P/map.jpg')

# 20x20 Grid to 2x2m Continuous Space Conversion
GRID_SIZE = 20
ENV_SIZE = 2.0  # meters

def grid_to_continuous(grid_x, grid_y):
    # Flip Y axis because grid (0,0) is bottom-left but array indices usually differ
    # But let's stick to standard Cartesian for now: 
    # Grid: (0,0) bottom-left -> (0.05, 0.05) continuous center of cell
    cell_size = ENV_SIZE / GRID_SIZE
    
    # Center of the cell
    sim_x = (grid_x + 0.5) * cell_size
    sim_y = (grid_y + 0.5) * cell_size
    return sim_x, sim_y

@app.route('/')
def index():
    return app.send_static_file('index.html')

@app.route('/assets/<path:path>')
def serve_assets(path):
    return send_file(os.path.join('dist/assets', path))

@app.route('/api/target', methods=['POST'])
def update_target():
    data = request.json
    grid_x = data.get('x')
    grid_y = data.get('y')

    if grid_x is None or grid_y is None:
        return jsonify({'error': 'Missing x or y'}), 400

    sim_x, sim_y = grid_to_continuous(grid_x, grid_y)

    try:
        with open(POSITION_FILE, 'w') as f:
            f.write(f"{sim_x}, {sim_y}\n")
        return jsonify({'status': 'success', 'sim_pos': {'x': sim_x, 'y': sim_y}})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/map', methods=['GET'])
def get_map():
    if os.path.exists(MAP_FILE):
        return send_file(MAP_FILE, mimetype='image/jpeg')
    else:
        return jsonify({'error': 'Map not ready'}), 404

@app.route('/api/heatmap', methods=['GET'])
def get_heatmap():
    # Heatmap is saved in the same directory as map.jpg (Bayes-Swarm-P/)
    heatmap_file = os.path.join(os.path.dirname(MAP_FILE), 'heatmap.jpg')
    if os.path.exists(heatmap_file):
        return send_file(heatmap_file, mimetype='image/jpeg')
    else:
        return jsonify({'error': 'Heatmap not ready'}), 404

@app.route('/api/reset', methods=['POST'])
def reset_simulation():
    try:
        reset_file = os.path.join(os.path.dirname(POSITION_FILE), 'reset_signal.txt')
        with open(reset_file, 'w') as f:
            f.write("RESET")
        return jsonify({'status': 'success', 'message': 'Reset signal sent'}), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# Persistent Leaderboard
LEADERBOARD_FILE = os.path.join(os.path.dirname(__file__), 'leaderboard.json')

import json

@app.route('/api/leaderboard', methods=['GET'])
def get_leaderboard():
    if os.path.exists(LEADERBOARD_FILE):
        try:
            with open(LEADERBOARD_FILE, 'r') as f:
                data = json.load(f)
                return jsonify(data)
        except:
            return jsonify([])
    return jsonify([])

@app.route('/api/leaderboard', methods=['POST'])
def update_leaderboard():
    try:
        new_entry = request.json
        
        # Read existing entries
        existing_entries = []
        if os.path.exists(LEADERBOARD_FILE):
            try:
                with open(LEADERBOARD_FILE, 'r') as f:
                    existing_entries = json.load(f)
            except:
                existing_entries = []
        
        # Append new entry (can be single dict or list)
        if isinstance(new_entry, list):
            existing_entries.extend(new_entry)
        else:
            existing_entries.append(new_entry)
        
        # Sort and keep top 50
        existing_entries.sort(key=lambda x: x['score'], reverse=True)
        top_entries = existing_entries[:50]
        
        with open(LEADERBOARD_FILE, 'w') as f:
            json.dump(top_entries, f)
            
        return jsonify(top_entries), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# Catch-all for React Router
@app.route('/<path:path>')
def catch_all(path):
    if path.startswith('api'):
        return jsonify({'error': 'Not found'}), 404
    return app.send_static_file('index.html')

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 3000))
    app.run(host='0.0.0.0', port=port, debug=False)
