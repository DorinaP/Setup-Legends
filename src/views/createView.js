import { html } from '../../node_modules/lit-html/lit-html.js';
import { dataService } from '../service/dataService.js';
import { goTo } from '../utility/goTo.js';
import { renderer } from '../utility/render.js';
import { createSubmitHandler } from '../utility/submiter.js';

const temp = (onCreate, errMsg, errors) => html`
    <section id="create">
        <div class="form">
          <img class="border" src="/images/banner.webp" alt="banner" />
          <h2>Add Setup</h2>
          <form class="create-form" @submit=${onCreate}>
            ${errMsg ? html`<div class="error">${errMsg}</div>` : null}
            <input class=${errors.name ? ' is-invalid' : ''} type="text" name="name" id="setup-name" placeholder="Setup Name" />
            <input class=${errors.imageUrl ? ' is-invalid' : ''} type="text" name="imageUrl" id="image-url" placeholder="Image URL" />
            <textarea class=${errors.description ? ' is-invalid' : ''} id="description" name="description" placeholder="Description" rows="2" cols="10"></textarea>
            <textarea class=${errors.parts ? ' is-invalid' : ''} id="parts-used" name="parts" placeholder="Parts" rows="2" cols="10"></textarea>
            <button type="submit">Add setup</button>
          </form>
        </div>
      </section>
`;

export function showCreateView() {
  update(null, {});

  function update(errMsg, errors) {
    renderer(temp(createSubmitHandler(onCreate), errMsg, errors));
  }

  async function onCreate(data, formRef) {
    const { name, imageUrl, description, parts } = data;

    try {
      if(name == '' || imageUrl == '' || description == '' || parts == '') {
          throw {
              error: new Error('All fields are required!'),
              errors: {
                  name: name == '',
                  imageUrl: imageUrl == '',
                  description: description == '',
                  parts: parts == ''
              }
          }
      };

    await dataService.createNew({name, imageUrl, description, parts});
    formRef.reset();
    goTo('/dashboard');

    }catch(err) {
        const message = err.message || err.error.message;
        update(message, err.errors || {});
    }
    
  }

  
}


