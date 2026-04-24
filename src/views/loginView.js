import { html } from '../../node_modules/lit-html/lit-html.js';
import { userService } from '../service/userService.js';
import { goTo } from '../utility/goTo.js';
import { renderer } from '../utility/render.js';
import { createSubmitHandler } from '../utility/submiter.js';
import { updateNav } from '../utility/updateNav.js';

const temp = (onLogin, errMsg, errors) => html`
    <section id="login">
        <div class="form">
          <img class="border" src="../images/banner.webp" alt="banner" />
          <h2>Login</h2>
          <form class="login-form" @submit=${onLogin}>
            ${errMsg ? html ` <div class="error">${errMsg}</div>` : null}
            <input class=${errors.email ? 'is-invalid' : ''} type="text" name="email" id="email" placeholder="email" />
            <input class=${errors.password ? 'is-invalid' : ''} type="password" name="password" id="password" placeholder="password" />
            <button type="submit">login</button>
            <p class="message">
              Dont have an account? <a href="/register">Sign up</a>
            </p>
          </form>
        </div>
      </section>
`;

export function showLoginView() {
  update(null, {});

  function update(errMsg, errors) {
    renderer(temp(createSubmitHandler(onLogin), errMsg, errors));
  }
    
  async function onLogin(data, formRef) {
    const {email, password} = data;

    try {
        if(!email || !password) {
            throw {
                error: new Error('All fields are required!'),
                errors: {
                    email: email == '',
                    password: password == '',
                }
            }
        }

    await userService.login({email, password})
    formRef.reset();
    updateNav();
    goTo('/dashboard'); 

    }catch(err) {
        let message = err.message || err.error.message;
        update(message, err.errors || {});
    }
  }
}


