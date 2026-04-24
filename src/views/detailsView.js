import { html } from '../../node_modules/lit-html/lit-html.js';
import { dataService } from '../service/dataService.js';
import { likesService } from '../service/likeService.js';
import { goTo } from '../utility/goTo.js';
import { renderer } from '../utility/render.js';
import { userUtil } from '../utility/userUtil.js';

const temp = (item, isOwner, userData, hasLiked, likes, addLike, delItem) => html`
      <section id="details">
        <div id="details-wrapper">
          <img id="details-img" src=${item.imageUrl} alt="example1" />
          <div>
            <p id="details-setup-name">${item.name}</p>
            <div id="info-wrapper">
              <div id="details-description">
                <p id="setup-description">${item.description}</p>
                <p id="details-parts">${item.parts}</p>
              </div>
            </div>
            <h3>Setup Likes:<span id="like">${likes}</span></h3>

            ${userData 
              ? html`
                <div id="action-buttons">
                    ${isOwner 
                      ? html`
                        <a href="/edit/${item._id}" class="edit">Edit</a>
                        <a @click=${delItem} href="javascript:void(0)" class="remove">Delete</a>`
                      : (!isOwner && !hasLiked) 
                          ? html`<a @click=${addLike} href="javascript:void(0)" id="like-btn">Like</a>`
                          : null}
                </div>` 
              : ''}

          </div>
        </div>
      </section>
`;

export async function showDetailsView(ctx) {
  const setupId = ctx.params.id;
  const userData = userUtil.getUserData();
  const item = await dataService.getDetails(setupId);
  const isOwner = userUtil.hasOwner(item._ownerId);

  update();

  async function update() {
      const { likes, hasLiked } = await likesService.getLikesById(setupId);

      renderer(temp(item, isOwner, userData, hasLiked, likes, addLike, delItem));
  }

  async function addLike() {
    
    
    try {
        await likesService.postLike({setupId})
        update();

    } catch (error) {
        alert(error.message);
    }
  }

  async function delItem(e) {
      e.preventDefault();

      const confirm = window.confirm('Are you sure?');

      if (!confirm) {
          return;
      }

      await dataService.delItem(setupId);
      goTo('/dashboard');
  }

}






