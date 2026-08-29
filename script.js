document.addEventListener('DOMContentLoaded', function () {
	const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
	const tiles = Array.from(document.querySelectorAll('.project-tile'));

	function applyFilter(filter) {
		tiles.forEach(tile => {
			const tags = (tile.getAttribute('data-tags') || '').split(/\s+/).filter(Boolean);
			const matches = filter === 'all' || tags.includes(filter);
			if (matches) {
				tile.classList.remove('hidden');
			} else {
				tile.classList.add('hidden');
			}
		});
	}

	filterBtns.forEach(btn => {
		btn.addEventListener('click', () => {
			filterBtns.forEach(b => b.classList.remove('active'));
			btn.classList.add('active');
			const f = btn.getAttribute('data-filter');
			applyFilter(f);
		});
	});

	// ensure initial state
	const active = document.querySelector('.filter-btn.active');
	if (active) applyFilter(active.getAttribute('data-filter'));
});

// Contact form submission handling
document.addEventListener('DOMContentLoaded', function () {
	const form = document.getElementById('contact-form');
	if (!form) return;

	const status = document.getElementById('form-status');

	form.addEventListener('submit', async function (e) {
		e.preventDefault();

		const name = form.querySelector('#name').value.trim();
		const email = form.querySelector('#email').value.trim();
		const message = form.querySelector('#message').value.trim();

		if (!name || !email || !message) {
			status.textContent = 'Please complete name, email, and message.';
			return;
		}

		const action = form.getAttribute('action') || '';

		// If Formspree action is not configured, fall back to mailto
		if (action.includes('your-form-id') || !action.includes('formspree.io')) {
			const subject = encodeURIComponent(form.querySelector('#subject').value || 'Portfolio inquiry');
			const body = encodeURIComponent(`Name: ${name}%0AEmail: ${email}%0A%0A${message}`);
			window.location.href = `mailto:vidhitadua.vd@gmail.com?subject=${subject}&body=${body}`;
			return;
		}

		// Submit to Formspree endpoint
		status.textContent = 'Sending…';
		try {
			const data = new FormData(form);
			const res = await fetch(action, {
				method: 'POST',
				body: data,
				headers: {
					'Accept': 'application/json'
				}
			});
			if (res.ok) {
				status.textContent = 'Thanks — your message was sent.';
				form.reset();
			} else {
				const json = await res.json();
				status.textContent = (json && json.error) ? json.error : 'There was an error sending your message.';
			}
		} catch (err) {
			status.textContent = 'Network error — please try again later.';
		}
	});
});
