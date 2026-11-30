import { describe, expect, it, vi } from "vitest";
import axios from "axios";
import { buscarCotacao, converterMoeda } from "../src/moeda";

vi.mock("axios", () => ({

default: {
    get:vi.fn()
}
 }));

 describe('Biblioteca de moedas', () => {
    it('deve buscar a cotação atual', async () => {
        axios.get.mockResolvedValue({
            data: {
                rates: { BRL: 5.36 }
            }
        });

        const cotacao = await buscarCotacao('USD', 'BRL');

        expect(cotacao).toBe(5.36);

        })
    });

    it('deve converter um valor de uma moeda para outra', async () => {
        axios.get.mockResolvedValue({
            data: {
                rates: { BRL: 5.36 }
            }
        });

        const valorConvertido = await converterMoeda(100, 'USD', 'BRL');
        expect(valorConvertido).toBe(536);
        });
    
    it('deve lançar um erro se o valor for menor ou igual a zero', async () => {
        await expect(converterMoeda(0, 'USD', 'BRL')).rejects.toThrow('O valor deve ser maior que zero.');
        await expect(converterMoeda(-10, 'USD', 'BRL')).rejects.toThrow('O valor deve ser maior que zero.');
    }

    );
    it('deve lançar um erro se a moeda destino não for encontrada', async () => {
        axios.get.mockResolvedValue({
            data: {
                rates: {}
            }
        });

        await expect(converterMoeda(100, 'USD', 'BRL')).rejects.toThrow('Moeda destino não encontrada na resposta da API.');
    });
