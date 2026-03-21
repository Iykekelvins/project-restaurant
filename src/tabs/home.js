export function createHomeTab() {
	const title = document.createElement('h1');
	const tagline = document.createElement('p');

	title.textContent = 'Welcome to the Kelvin Restaurant';
	tagline.textContent = 'We serve great meals.';

	document.getElementById('content').innerHTML = '';
	document.getElementById('content').append(title, tagline);
}
