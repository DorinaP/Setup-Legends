import {html} from '../../node_modules/lit-html/lit-html.js';
import {renderer} from '../utility/render.js'

const temp = () => html`
    <section id="home">
        <a href="/"><img id="home-img" src="/images/show.webp" alt="home-img" /></a>
        <h1>
          Welcome to Setup Legends, discover, share, and be inspired by epic gaming PC setups from around the world.
          Whether you're showcasing your ultimate battlestation or seeking ideas to elevate your own, Setup Legends is
          the hub where creativity meets performance. Join the community and let your setup shine!
        </h1>
      </section>
`;

export function showHomeView() {
    renderer(temp());
}
