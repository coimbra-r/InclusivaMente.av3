import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { buildNumberTraceExercise, buildPartialSvgPath,
  getNumberTracingTarget, getNumberTracingTotalRounds } from './numberTracePaths.ts';
import type { SampledStroke } from './numberTracePaths.ts';

const fases = ['numeros-tracar-1', 'numeros-tracar-2'];
function* exercicios() {
  for (const fase of fases) {
    for (let seed = 1; seed <= 10; seed++) {
      for (let rodada = 0; rodada < 4; rodada++) {
        yield buildNumberTraceExercise(fase, rodada, seed);
      }
    }
  }
}

// Traço sintético de comprimento 20: dois segmentos perpendiculares.
const traco: SampledStroke = {
  points: [{x: 0, y: 0}, {x: 10, y: 0}, {x: 10, y: 10}],
  cumLengths: [0, 10, 20], totalLength: 20, dots: [],
  svgPath: 'M 0.0 0.0 L 10.0 0.0 L 10.0 10.0'
};

describe('Avaliação 3 - Traçado de números', () => {
  it('01 - retorna zero rodadas para fases desconhecidas', () => {
    assert.equal(getNumberTracingTotalRounds('fase-inexistente'), 0);
    assert.equal(getNumberTracingTotalRounds(''), 0);
  });
  it('02 - repete a sequência de alvos após quatro rodadas', () => {
    for (const fase of fases) {
      for (let r = 0; r < 4; r++) {
        assert.equal(getNumberTracingTarget(fase, r, 7),
          getNumberTracingTarget(fase, r + 4, 7));
      }
    }
  });
  it('03 - normaliza a semente zero para um', () => {
    for (const fase of fases) {
      for (let r = 0; r < 4; r++) {
        assert.equal(getNumberTracingTarget(fase, r, 0),
          getNumberTracingTarget(fase, r, 1));
      }
    }
  });
  it('04 - representa os algarismos do número na ordem correta', () => {
    for (const ex of exercicios()) {
      assert.equal(ex.digits.map(d => d.digit).join(''), String(ex.value));
    }
  });
  it('05 - dimensiona a área de desenho e separa os algarismos', () => {
    for (const ex of exercicios()) {
      assert.equal(ex.viewBoxHeight, 160);
      assert.equal(ex.viewBoxWidth, ex.digits.length === 1 ? 120 : 254);
      assert.deepEqual(ex.digits.map(d => d.offsetX),
        ex.digits.length === 1 ? [0] : [0, 134]);
    }
  });
  it('06 - calcula o comprimento acumulado pela distância entre pontos', () => {
    for (const ex of exercicios()) {
      for (const digit of ex.digits) {
        for (const s of digit.strokes) {
          assert.equal(s.cumLengths.length, s.points.length);
          assert.equal(s.cumLengths[0], 0);
          let distancia = 0;
          for (let i = 1; i < s.points.length; i++) {
            distancia += Math.hypot(s.points[i].x - s.points[i-1].x,
              s.points[i].y - s.points[i-1].y);
            assert.ok(Math.abs(s.cumLengths[i] - distancia) < 1e-8);
          }
          assert.ok(Math.abs(s.totalLength - distancia) < 1e-8);
        }
      }
    }
  });
  it('07 - distribui os pontos-guia uniformemente ao longo do comprimento', () => {
    for (const ex of exercicios()) {
      for (const digit of ex.digits) {
        for (const s of digit.strokes) {
          const passo = s.totalLength / (s.dots.length - 1);
          assert.equal(s.dots[0].dist, 0);
          assert.ok(Math.abs(s.dots.at(-1)!.dist - s.totalLength) < 1e-8);
          for (let i = 1; i < s.dots.length; i++) {
            assert.ok(Math.abs(s.dots[i].dist - s.dots[i-1].dist - passo) < 1e-8);
          }
        }
      }
    }
  });
  it('08 - não desenha um caminho quando a distância é zero ou negativa', () => {
    assert.equal(buildPartialSvgPath(traco, 0), '');
    assert.equal(buildPartialSvgPath(traco, -5), '');
  });
  it('09 - retorna o caminho inteiro quando a distância alcança ou excede o comprimento', () => {
    assert.equal(buildPartialSvgPath(traco, 20), traco.svgPath);
    assert.equal(buildPartialSvgPath(traco, 50), traco.svgPath);
  });
  it('10 - interpola a posição final do caminho parcial entre dois pontos', () => {
    assert.equal(buildPartialSvgPath(traco, 5), 'M 0.0 0.0 L 5.0 0.0');
    assert.equal(buildPartialSvgPath(traco, 15), 'M 0.0 0.0 L 10.0 0.0 L 10.0 5.0');
  });
});
