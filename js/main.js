// js/main.js
import { supabase } from './supabase.js';

async function fetchAndDisplayClans() {
    const { data: clans, error } = await supabase.from('clans').select('*');

    // IMPROVED ERROR HANDLING:
    // If there's an error OR if the clans data is null, stop the function.
    if (error || !clans) {
        console.error('Error fetching clans:', error);
        const clanListDiv = document.getElementById('clan-list');
        clanListDiv.innerHTML = '<p style="color: #f87171;">Failed to load clan data. Check your network connection and security settings.</p>';
        return; // Stop the function here to prevent the crash
    }

    const clanListDiv = document.getElementById('clan-list');
    clanListDiv.innerHTML = '';

    clans.forEach(clan => {
        const card = document.createElement('div');
        card.classList.add('clan-card');

        card.innerHTML = `
            <img src="${clan.logo_url || 'https://placehold.co/100x100/0b0f19/1e293b?text=CLAN'}" alt="${clan.name} Logo">
            <div class="card-content">
                <h2>${clan.name}</h2>
                <p>${clan.description}</p>
                <div class="achievements">
                    <strong>Achievements:</strong> ${clan.achievements}
                </div>
            </div>
        `;
        
        clanListDiv.appendChild(card);
    });
}

fetchAndDisplayClans();