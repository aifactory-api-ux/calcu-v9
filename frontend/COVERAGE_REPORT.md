# Coverage Report — frontend

Fecha: 2026-04-28 | Stack: TypeScript/React/Vite | Directorio: frontend

## Resumen

| Métrica | Valor |
|---------|-------|
| Estado | 🟡 PARCIAL |
| Tests ejecutados | 20 |
| Tests pasados | 15 |
| Tests fallidos | 5 |

## Tests fallidos / errores

- `performCalculation('add')` — Bug en utils.ts: el operador '+' no es reconocido por performCalculation (solo funciona con el operador '-')
- `handleOperator` — El cálculo no se realiza correctamente debido al bug en performCalculation
- `handleEquals` — Mismo bug en performCalculation afecta el resultado
- `formatResult` — Error de precisión en punto flotante (0.1+0.2 = 0.3000000000 vs 0.3)
- `calculateFromString` — Mismo bug en performCalculation
- `Calculator.test.tsx` — Error de módulo: no se encuentra '@testing-library/dom'

## Output completo

```
 RUN  v1.6.1 /workspace/c927f5e7-0d8a-43c6-a642-7bc0d582e881/frontend

 ❯ tests/utils.test.ts  (20 tests | 5 failed) 27ms
   ❯ tests/utils.test.ts > handleOperator > should perform calculation when operator pressed after value input
     → expected '5' to be '15' // Object.is equality
   ❯ tests/utils.test.ts > handleEquals > should perform calculation and clear operator
     → expected '5' to be '15' // Object.is equality
   ❯ tests/utils.test.ts > performCalculation > should add two numbers
     → expected 5 to be 15 // Object.is equality
   ❯ tests/utils.test.ts > formatResult > should format float with precision
     → expected '0.3000000000' to be '0.3' // Object.is equality
   ❯ tests/Calculator.test.tsx  (0 test)

 FAIL  tests/Calculator.test.tsx [ tests/Calculator.test.tsx ]
Error: Cannot find module '@testing-library/dom'

 Test Files  2 failed (2)
      Tests  5 failed | 15 passed (20)
   Duration  2.90s
```
