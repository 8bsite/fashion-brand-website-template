/** palette: five full-width colour bands that stack like layers, each naming a colour, a garment type and what it is used for (animation: scene:bands) */
export default function Palette() {
  return (
    <section id="palette" data-8b-section="palette">
      <header className="pal__head">
        <h2 className="m-text-3">The season in five colours</h2>
        <p className="m-text-5">Every autumn–winter piece is cut from these five rolls, so whatever you buy this season stacks with everything else you own from it.</p>
      </header>
      <ol className="pal__bands" data-8b-items=":scope > li" data-8b-fixed="5">
        <li className="pal__band">
          <p className="pal__tag m-text-4">Outer shells</p>
          <h3 className="pal__name m-text-6">Signal red</h3>
          <p className="pal__use m-text">Shell jackets, zip pulls and the lining of every hood. The colour you are seen in from across the street.</p>
        </li>
        <li className="pal__band">
          <p className="pal__tag m-text-4">Knits and fleece</p>
          <h3 className="pal__name m-text-6">Marigold</h3>
          <p className="pal__use m-text">Chunky knits and sheer mid layers, warm under red and loud under cobalt.</p>
        </li>
        <li className="pal__band">
          <p className="pal__tag m-text-4">Padding and puffers</p>
          <h3 className="pal__name m-text-6">Cobalt</h3>
          <p className="pal__use m-text">Puffers and quilted vests in a deep blue that holds its colour after a hundred washes.</p>
        </li>
        <li className="pal__band">
          <p className="pal__tag m-text-4">Faux fur and trims</p>
          <h3 className="pal__name m-text-6">Peony</h3>
          <p className="pal__use m-text">Collars, cuffs and one full fur coat, soft enough to soften the louder panels.</p>
        </li>
        <li className="pal__band">
          <p className="pal__tag m-text-4">Shirts and base layers</p>
          <h3 className="pal__name m-text-6">Glacier</h3>
          <p className="pal__use m-text">Overshirts and tees in a pale cold blue that sits under every other colour.</p>
        </li>
      </ol>
    </section>
  );
}
