const baseUrl = 'https://rickandmortyapi.com/api';
const characterUrl = baseUrl + '/character/';

export const getRick = () => {
    return fetch(characterUrl + '1').then(res => res.json());
}