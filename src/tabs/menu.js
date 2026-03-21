export function createMenuTab() {
	const title = document.createElement('h1');
	const menuEl = document.createElement('ul');

	const menuList = ['Rice', 'Plantain', 'Beans', 'Fish roll'];

	title.textContent = "Here's a list of our menu";

	menuList.forEach((item) => {
		const itemEl = document.createElement('li');
		itemEl.textContent = item;
		menuEl.appendChild(itemEl);
	});
	document.getElementById('content').innerHTML = '';
	document.getElementById('content').append(title, menuEl);
}
