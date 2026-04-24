import { html } from '../../node_modules/lit-html/lit-html.js';
import { dataService } from '../service/dataService.js';
import { goTo } from '../utility/goTo.js';
import { renderer } from '../utility/render.js';
import { createSubmitHandler } from '../utility/submiter.js';

const temp = (item, onEdit, errMsg, errors) => html`
    <section id="edit">
        <div class="form">
          <img class="border" src="../images/banner.webp" alt="banner" />
          <h2>Edit Setup</h2>
          <form class="edit-form" @submit=${onEdit}>
            ${errMsg ? html`<div class="error">${errMsg}</div>` : null}
            <input class=${errors.name ? ' is-invalid' : ''} type="text" name="name" id="setup-name" placeholder="Setup Name" .value=${item.name} />
            <input class=${errors.imageUrl ? ' is-invalid' : ''} type="text" name="imageUrl" id="image-url" placeholder="Image URL" .value=${item.imageUrl} />
            <textarea class=${errors.description ? ' is-invalid' : ''} id="description" name="description" placeholder="Description" rows="2" cols="10" .value=${item.description}></textarea>
            <textarea class=${errors.parts ? ' is-invalid' : ''} id="parts-used" name="parts" placeholder="Parts" rows="2" cols="10" .value=${item.parts}></textarea>
            <button type="submit">Edit</button>
          </form>
        </div>
      </section>
`;

export async function showEditView(ctx) {
    let id = ctx.params.id;
    const item = await dataService.getDetails(id);

    update(item, null, {});

    function update(item, errMsg, errors) {
      renderer(temp(item, createSubmitHandler(onEdit), errMsg, errors));
    }

    async function onEdit(data, formRef) {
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

        await dataService.editItem(id, {name, imageUrl, description, parts});
        formRef.reset();
        goTo(`/details/${id}`);

        }catch(err) {
            const message = err.message || err.error.message;
            update(data, message, err.errors || {});
        }

    }


}


