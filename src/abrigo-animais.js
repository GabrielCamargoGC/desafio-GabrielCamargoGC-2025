const DADOS_ANIMAIS = {
  'Rex': { tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
  'Mimi': { tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
  'Fofo': { tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
  'Zero': { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
  'Bola': { tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
  'Bebe': { tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
  'Loco': { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] },
};

const TODOS_OS_BRINQUEDOS = new Set(Object.values(DADOS_ANIMAIS).flatMap(animal => animal.brinquedos));

class AbrigoAnimais {

  _verificaSubsequencia(listaPrincipal, sublista) {
      let i = 0;
      let j = 0;
      while (i < listaPrincipal.length && j < sublista.length) {
          if (listaPrincipal[i] === sublista[j]) {
              j++;
          }
          i++;
      }
      return j === sublista.length;
  }

  _temTodosItens(listaPrincipal, sublista) {
      const setPrincipal = new Set(listaPrincipal);
      return sublista.every(item => setPrincipal.has(item));
  }

  encontraPessoas(brinquedosPessoa1Str, brinquedosPessoa2Str, animaisConsideradosStr) {
      const animaisConsiderados = animaisConsideradosStr.split(',').map(s => s.trim());
      const brinquedosPessoa1 = brinquedosPessoa1Str.split(',').map(s => s.trim());
      const brinquedosPessoa2 = brinquedosPessoa2Str.split(',').map(s => s.trim());

      const contagemAnimais = {};
      for (const animal of animaisConsiderados) {
          if (!DADOS_ANIMAIS[animal]) {
              return { erro: 'Animal inválido' };
          }
          contagemAnimais[animal] = (contagemAnimais[animal] || 0) + 1;
          if (contagemAnimais[animal] > 1) {
              return { erro: 'Animal inválido' };
          }
      }
      
      const todosBrinquedosPessoas = [...brinquedosPessoa1, ...brinquedosPessoa2];
      for (const brinquedo of todosBrinquedosPessoas) {
          if (brinquedo && !TODOS_OS_BRINQUEDOS.has(brinquedo)) {
              return { erro: 'Brinquedo inválido' };
          }
      }

      const adocoesPessoa1 = [];
      const adocoesPessoa2 = [];
      const resultados = {};

      for (const nomeAnimal of animaisConsiderados) {
          const animal = DADOS_ANIMAIS[nomeAnimal];
          let pessoa1Qualificada = false;
          let pessoa2Qualificada = false;

          if (nomeAnimal === 'Loco') {
              const pessoa1TemBrinquedos = this._temTodosItens(brinquedosPessoa1, animal.brinquedos);
              const pessoa2TemBrinquedos = this._temTodosItens(brinquedosPessoa2, animal.brinquedos);

              if (pessoa1TemBrinquedos && adocoesPessoa1.length > 0) {
                  pessoa1Qualificada = true;
              }
              if (pessoa2TemBrinquedos && adocoesPessoa2.length > 0) {
                  pessoa2Qualificada = true;
              }
          } else {
              pessoa1Qualificada = this._verificaSubsequencia(brinquedosPessoa1, animal.brinquedos);
              pessoa2Qualificada = this._verificaSubsequencia(brinquedosPessoa2, animal.brinquedos);
          }

          const podeAdotarPessoa1 = adocoesPessoa1.length < 3;
          const podeAdotarPessoa2 = adocoesPessoa2.length < 3;

          if (pessoa1Qualificada && !pessoa2Qualificada && podeAdotarPessoa1) {
              adocoesPessoa1.push(nomeAnimal);
              resultados[nomeAnimal] = 'pessoa 1';
          } else if (!pessoa1Qualificada && pessoa2Qualificada && podeAdotarPessoa2) {
              adocoesPessoa2.push(nomeAnimal);
              resultados[nomeAnimal] = 'pessoa 2';
          } else {
              resultados[nomeAnimal] = 'abrigo';
          }
      }
      
      const listaFinal = Object.keys(resultados)
          .sort()
          .map(animal => `${animal} - ${resultados[animal]}`);

      return { lista: listaFinal };
  }
}

export { AbrigoAnimais as AbrigoAnimais };