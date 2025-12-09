document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('login-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = document.getElementById('login-email').value.trim();
      var senha = document.getElementById('login-senha').value.trim();
      var msg = document.getElementById('login-msg');
      if (!email || !senha) {
        msg.textContent = 'Preencha e-mail e senha.';
        msg.style.color = '#f59e0b';
        return;
      }
      if (email === 'maria.eduarda@gmail.com' && senha === 'abc123') {
        try { localStorage.setItem('vitalong_user', email); } catch(_){ }
        msg.textContent = 'Login realizado.';
        msg.style.color = '#22c55e';
        window.location.href = 'painel.html';
        return;
      }
      msg.textContent = 'Credenciais inválidas.';
      msg.style.color = '#ef4444';
    });
  }
});
