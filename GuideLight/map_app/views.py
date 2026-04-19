import json
import os
from django.shortcuts import render
from django.http import JsonResponse

def home(request):
    return render(request, 'map_app/home.html')

def get_safety_data(request):
    current_dir = os.path.dirname(os.path.abspath(__file__))
    
    rzeszow_file = os.path.join(current_dir, '247.geojson')
    przestepczosc_file = os.path.join(current_dir, 'Przestepczosc.json')
    lamps_file = os.path.join(current_dir, 'lamps.geojson')

    try:
        # Wczytujemy GeoJSON z punktami 24/7
        with open(rzeszow_file, 'r', encoding='utf-8') as f:
            rzeszow_data = json.load(f)

        with open(przestepczosc_file, 'r', encoding='utf-8') as f:
            przestepczosc_data = json.load(f)
            
        with open(lamps_file, 'r', encoding='utf-8') as f:
            lamps_data = json.load(f)

        results = {
            "osm_safe_spots": rzeszow_data, 
            "danger_zones": przestepczosc_data,
            "lamps": lamps_data
        }

        return JsonResponse(results)

    except Exception as e:
        print("BŁĄD CZYTANIA JSON:", e) 
        return JsonResponse({"error": "Błąd lokalnych danych: " + str(e)}, status=500)