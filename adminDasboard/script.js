function showPage(page) {
  document.getElementById('listPage').classList.add('hidden');
  document.getElementById('detailNasiPage').classList.add('hidden');
  document.getElementById('detailEsTehPage').classList.add('hidden');
  document.getElementById('detailEsKrimPage').classList.add('hidden');

  document.getElementById(page + 'Page').classList.remove('hidden');
}