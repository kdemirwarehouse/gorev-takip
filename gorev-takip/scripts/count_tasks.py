#!/usr/bin/env python3
"""
Görev sayacı - JSON dosyasından görev istatistiklerini hesaplar.
"""
import json
import sys


def count_tasks(filename="tasks.json"):
    """Görev sayısını ve tamamlanma oranını hesaplar."""
    try:
        with open(filename, "r", encoding="utf-8") as f:
            tasks = json.load(f)
    except FileNotFoundError:
        print(f"Dosya bulunamadı: {filename}")
        return

    total = len(tasks)
    done = sum(1 for t in tasks if t.get("done"))
    
    print(f"Toplam görev: {total}")
    print(f"Tamamlanan:   {done}")
    if total > 0:
        print(f"İlerleme:     %{done/total*100:.0f}")


if __name__ == "__main__":
    filename = sys.argv[1] if len(sys.argv) > 1 else "tasks.json"
    count_tasks(filename)
