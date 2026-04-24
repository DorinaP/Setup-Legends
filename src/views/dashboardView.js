import { html } from '../../node_modules/lit-html/lit-html.js';
import { dataService } from '../service/dataService.js';
import { renderer } from '../utility/render.js';

const temp = (items) => html`
    <h2>Setup Showcase</h2>
    <section id="setups">
    ${items.length > 0 
      ? items.map(item => cardTemp(item)) 
      : html`<h2 id="no-setup">No Setups Added.</h2>`}
    </section>
`;

const cardTemp = (item) => html`
        <div class="setup">
          <img src=${item.imageUrl} alt="example2" />
          <div class="setup-info">
            <h3 class="setup-name">${item.name}</h3>
            <p class="description">${item.description}</p>
            <a class="details-btn" href="/details/${item._id}">Details</a>
          </div>
        </div>
`;

export async function showDashboardView() {
    const items = await dataService.getAll();

    renderer(temp(items));
}

