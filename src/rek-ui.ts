// Dag 10: visa rekommendationen i sidan.

// Lägger klassen "rekommenderad" på de rättkort (article) i container vars data-id finns i listan ids,
// och tar bort den från alla andra. Anropas om och om igen, så den ska alltid ge rätt slutresultat.
// Tips: kort.dataset.id är en sträng. ids innehåller tal.
export function markeraRekommenderade(container: HTMLElement, ids: number[]): void {
  // TODO
  const allaKort = container.querySelectorAll("article");

  for (const ettKort of allaKort) {
    ettKort.classList.toggle("rekommenderad", ids.includes(Number(ettKort.dataset.id)));
  }
  

  
}

// Lägger till ett <p class="rekommendation"> med texten rubrik sist i container.
// Tömmer INTE container, och tar bort eventuell gammal .rekommendation först så att det aldrig blir två.
export function visaRekommendation(container: HTMLElement, rubrik: string): void {
  // TODO
  //Overkill, bara en skall vara rekommendaton
  const allaKort = container.querySelectorAll(".rekommendation");
  for (const ettKort of allaKort)
    ettKort.classList.remove("rekommendation");

  const p = document.createElement("p");
  p.textContent = rubrik;
  p.classList.add("rekommendation");
  container.append(p);

}
