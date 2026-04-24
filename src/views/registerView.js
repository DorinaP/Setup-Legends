import { html } from '../../node_modules/lit-html/lit-html.js';
import { renderer } from '../utility/render.js';
import { createSubmitHandler } from '../utility/submiter.js';
import { userService } from '../service/userService.js';
import { goTo } from '../utility/goTo.js';
import { updateNav } from '../utility/updateNav.js'

const temp = (onRegister, errMsg, errors) => html`
    <section id="register">
        <div class="form">
          <img class="border" src="/images/banner.webp" alt="banner" />
          <h2>Register</h2>
          <form class="register-form" @submit=${onRegister}>
            ${errMsg ? html` <div class="error">${errMsg}</div> `: null}
            <input type="text" class=${errors.email ? 'is-invalid' : ''} name="email" id="register-email" placeholder="email"/>
            <input type="password" class=${errors.password ? 'is-invalid' : ''} name="password" id="register-password" placeholder="password"/>
            <input type="password" class=${errors.repeatPass ? 'is-invalid' : ''} name="repeatPass" id="repeat-password" placeholder="repeat password"/>
            <button type="submit">register</button>
            <p class="message"> Already have an account? <a href="/login">Sign in</a></p>
          </form>
        </div>
      </section>
`;

export function showRegisterView() {
    update(null, {});

    function update(errMsg, errors) {
        renderer(temp(createSubmitHandler(onRegister), errMsg, errors));
    }

    async function onRegister(data, formRef) {
        const {email, password, repeatPass} = data;

        try{
            if(email == '' || password == '' || repeatPass == '') {
                throw {
                    error: new Error('All fields are required!'),
                    errors: {
                        email: email == '',
                        password: password == '',
                        repeatPass: repeatPass == ''
                    }
                }
            };

            if(password != repeatPass) {
                throw {
                    error: new Error('Passwords do not match!'),
                    errors: {
                        password: true,
                        repeatPass: true
                    }
                }
            };

        await userService.register({email, password});
        formRef.reset();
        updateNav();
        goTo('/dashboard');

        }catch(err) {
            let message = err.message || err.error.message;
            update(message, err.errors || {});
        }
    }
    
}


