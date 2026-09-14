import { describe, expect, it } from "vitest";
import {
    somar,
    subtrair,
    multiplicar,
    dividir,
    elevar,
    fatorial,
    ehPar,
    media,
    ehPrimo,
    limitar,
    fibonacci
} from '../src/math'

describe('Biblioteca matemática.', () => {
    it('deve somar dois números.', () => {
        expect(somar(2, 3)).toBe(5);
        expect(somar(-2, 5)).toBe(3);
    })
    it('deve subtrair dois números.', () => {
        expect(subtrair(10, 4)).toBe(6);
        expect(subtrair(25, 9)).toBe(16);
    })
    it('deve subtrair dois números negativos.', ()=>{
        expect(subtrair(-10, -8)).toBe(-2);
    })
    it('deve subtrir um número positivo de um negativo.', ()=>{
        expect(subtrair(25, -6)).toBe(31);
    })
    it('deve multiplicar dois números positivos.', ()=>{
        expect(multiplicar(4, 3)).toBe(12);
    })
    it('deve multiplicar dois números negativos.', ()=>{
        expect(multiplicar(-3, -4)).toBe(12);
    })
    it('deve multiplicar um número positivo e um número negativo.', ()=>{
        expect(multiplicar(12, -3)).toBe(-36);
        expect(multiplicar(-12, 3)).toBe(-36);
    })
    it('deve dividir dois numeros para o resultado ser inteiro.', ()=>{
        expect(dividir(12, 4)).toBe(3);
        expect(dividir(81, 9)).toBe(9);
    })
    it('deve dividir dois numeros para o resultado ser decimal.', ()=>{
        expect(dividir(16, 5)).toBe(3.2)
    })
    it('deve dividir dois numeros negativos.', ()=>{
        expect(dividir(-12, -3)).toBe(4);
    })
    it('deve dividir um numero negativo por um positivo.', ()=>{
        expect(dividir(-10, 2)).toBe(-5);
        expect(dividir(10, -2)).toBe(-5);
    })
    it('deve elevar um numero positivo ao quadrado.', ()=>{
        expect(elevar(4,2)).toBe(16);
    })
    it('deve elevar um numero negativo ao quadrado.', ()=>{
        expect(elevar(-4, 2)).toBe(16);
    })
    it('deve elevar um numero positivo a um expoente negativo.', ()=>{
        expect(elevar(2, -3)).toBe(0.125);
    })
    it('deve fatoriar um número.', ()=>{
        expect(fatorial(5)).toBe(120);
        expect(fatorial(4)).toBe(24);
    })
    it('deve descobrir se o número é par.', ()=>{
        expect(ehPar(1)).toBe(false);
        expect(ehPar(2)).toBe(true);
    })
    it('deve calcular a média de números.', ()=>{
        expect(media([2, 4, 6])).toBe(4);
        expect(media([10, 20, 30, 40])).toBe(25);
    })
    it('deve calcular a média de números negativos.', ()=>{
        expect(media([-2, -4, -6])).toBe(-4);
    })
    it('deve verificar se um número é primo.', ()=>{
        expect(ehPrimo(2)).toBe(true);
        expect(ehPrimo(7)).toBe(true);
        expect(ehPrimo(10)).toBe(false);
    })
    it('deve verificar se números menores ou iguais a um não são primos.', ()=>{
        expect(ehPrimo(1)).toBe(false);
        expect(ehPrimo(0)).toBe(false);
        expect(ehPrimo(-5)).toBe(false);
    })
    it('deve retornar o valor da sequência de fibonacci.', ()=>{
        expect(fibonacci(0)).toBe(0);
        expect(fibonacci(1)).toBe(1);
        expect(fibonacci(5)).toBe(5);
        expect(fibonacci(10)).toBe(55);
    })
});