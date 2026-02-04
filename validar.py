import json

with open('/Users/ibacrea/Documents/icfes k/data/preguntas.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

total_preguntas = 0
errores = []

for materia, preguntas in data.items():
    print(f"\n{materia}: {len(preguntas)} preguntas")
    total_preguntas += len(preguntas)
    
    for idx, p in enumerate(preguntas):
        # Verificar que respuesta es un índice válido (0-3)
        if not isinstance(p.get('respuesta'), int):
            errores.append(f"{materia}[{idx}] ({p.get('id')}): respuesta no es número")
        elif p.get('respuesta') < 0 or p.get('respuesta') > 3:
            errores.append(f"{materia}[{idx}] ({p.get('id')}): respuesta={p.get('respuesta')} fuera de rango 0-3")
        
        # Verificar que hay exactamente 4 opciones
        if len(p.get('opciones', [])) != 4:
            errores.append(f"{materia}[{idx}] ({p.get('id')}): {len(p.get('opciones', []))} opciones (debe ser 4)")

print(f"\n✅ Total: {total_preguntas} preguntas")
if errores:
    print(f"\n❌ Errores encontrados ({len(errores)}):")
    for e in errores[:10]:
        print(f"  - {e}")
else:
    print("✅ Todas las preguntas correctas: solo 1 respuesta válida (0-3) y 4 opciones cada una")
