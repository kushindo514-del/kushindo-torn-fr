// ==UserScript==
// @name         Kushindo Torn FR
// @namespace    https://github.com/kushindo514-del/kushindo-torn-fr
// @version      1.0.2
// @description  Aide de traduction française locale pour les libellés courants de Torn.
// @author       Kushindo
// @license      MIT
// @match        https://www.torn.com/*
// @run-at       document-idle
// @grant        none
// ==/UserScript==

(() => {
  'use strict';

  // Ne jamais modifier la page de guerre de faction demandée.
  const query = new URLSearchParams(location.search);
  if (location.pathname.endsWith('/factions.php') &&
      query.get('step') === 'your' && query.get('type') === '1') return;
  if (window.__kushindoTornFR) return;
  window.__kushindoTornFR = true;

  const translations = {
    'Your Items':'Vos objets','Your Bazaar':'Votre bazar','Your Profile':'Votre profil',
    'Your Faction':'Votre faction','Faction News':'Actualités de la faction',
    'Faction Members':'Membres de la faction','Faction Management':'Gestion de la faction',
    'Faction Ranks':'Rangs de faction','Faction Applications':'Candidatures à la faction',
    'Organized Crimes':'Crimes organisés','Crime':'Crime','Crimes':'Crimes',
    'Hospital':'Hôpital','Hospitalized':'Hospitalisé','Travel':'Voyage',
    'Education':'Éducation','Missions':'Missions','Events':'Événements',
    'Messages':'Messages','Inbox':'Boîte de réception','Sent':'Envoyés',
    'Send Message':'Envoyer un message','Compose Message':'Rédiger un message',
    'Market':'Marché','Item Market':'Marché des objets','Points Market':'Marché des points',
    'Properties':'Propriétés','Jobs':'Emplois','Gym':'Salle de sport',
    'Your Gym':'Votre salle de sport','Bank':'Banque','Stock Market':'Bourse',
    'Stocks':'Actions','Casino':'Casino','City':'Ville','Map':'Carte',
    'Newspaper':'Journal','Hall of Fame':'Temple de la renommée','Home':'Accueil',
    'Overview':'Aperçu','Statistics':'Statistiques','Settings':'Paramètres',
    'Preferences':'Préférences','Help':'Aide','Logout':'Déconnexion','Log Out':'Déconnexion',
    'Login':'Connexion','Register':'S’inscrire','Search':'Rechercher','Search...':'Rechercher...',
    'Submit':'Valider','Save':'Enregistrer','Cancel':'Annuler','Close':'Fermer',
    'Confirm':'Confirmer','Delete':'Supprimer','Edit':'Modifier','Update':'Mettre à jour',
    'Refresh':'Actualiser','Back':'Retour','Next':'Suivant','Previous':'Précédent',
    'Continue':'Continuer','Yes':'Oui','No':'Non','Loading':'Chargement',
    'Loading...':'Chargement...','Online':'En ligne','Offline':'Hors ligne',
    'Status':'Statut','Level':'Niveau','Rank':'Rang','Age':'Âge','Gender':'Sexe',
    'Name':'Nom','Description':'Description','Details':'Détails','Price':'Prix',
    'Quantity':'Quantité','Amount':'Montant','Total':'Total','Cash':'Argent liquide',
    'Money':'Argent','Points':'Points','Energy':'Énergie','Nerve':'Nerf',
    'Happy':'Bonheur','Life':'Vie','Strength':'Force','Defense':'Défense',
    'Speed':'Vitesse','Dexterity':'Dextérité','Battle Stats':'Statistiques de combat',
    'Attack':'Attaquer','Attack!':'Attaquer !','Hospitalize':'Hospitaliser',
    'Revive':'Réanimer','Trade':'Échanger','Send':'Envoyer','Buy':'Acheter',
    'Sell':'Vendre','Use':'Utiliser','Equip':'Équiper','Unequip':'Déséquiper',
    'Withdraw':'Retirer','Deposit':'Déposer','Collect':'Récupérer',
    'Train':'S’entraîner','Training':'Entraînement','Points spent':'Points dépensés',
    'Last Action':'Dernière action','Last Seen':'Vu pour la dernière fois',
    'Joined':'A rejoint','Member':'Membre','Members':'Membres',
    'Applications':'Candidatures','Apply':'Postuler','Invite':'Inviter',
    'Leave':'Quitter','Join':'Rejoindre','Accept':'Accepter','Decline':'Refuser',
    'Kick':'Expulser','Promote':'Promouvoir','Demote':'Rétrograder',
    'War':'Guerre','Wars':'Guerres','Ranked War':'Guerre classée',
    'Respect':'Respect','Chain':'Chaîne','Chains':'Chaînes','Attacks':'Attaques',
    'Defends':'Défenses','Rewards':'Récompenses','Reward':'Récompense',
    'No results found':'Aucun résultat','No items found':'Aucun objet trouvé',
    'Are you sure?':'Êtes-vous sûr ?'
  };
  const keys = Object.keys(translations).sort((a,b) => b.length-a.length);
  const excluded = new Set(['SCRIPT','STYLE','NOSCRIPT','TEXTAREA','INPUT','OPTION','CODE','PRE','SVG']);
  const originals = new WeakMap();
  let enabled = true;

  function protectedNode(node) {
    const el = node.parentElement;
    if (!el || excluded.has(el.tagName) || el.isContentEditable) return true;
    return !!el.closest('a[href*="profiles.php"],a[href*="factions.php"],[class*="chat"],[id*="chat"],[class*="forum"],[id*="forum"],[class*="comment"],[class*="signature"]');
  }
  function translateNode(node) {
    if (!enabled || node.nodeType !== Node.TEXT_NODE || protectedNode(node)) return;
    if (!originals.has(node)) originals.set(node, node.nodeValue);
    const original = originals.get(node);
    if (!original || original.length > 180) return;
    const trimmed = original.trim();
    if (Object.prototype.hasOwnProperty.call(translations, trimmed)) {
      node.nodeValue = original.slice(0, original.indexOf(trimmed)) + translations[trimmed] +
        original.slice(original.indexOf(trimmed) + trimmed.length);
    }
  }
  function scan(root) {
    if (!enabled || !root) return;
    if (root.nodeType === Node.TEXT_NODE) return translateNode(root);
    if (root.nodeType !== Node.ELEMENT_NODE && root !== document) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) translateNode(node);
  }
  function restore() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) if (originals.has(node)) node.nodeValue = originals.get(node);
  }

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.textContent = 'FR ON';
  toggle.title = 'Activer ou désactiver la traduction française';
  Object.assign(toggle.style, {
    position:'fixed', right:'12px', bottom:'72px', zIndex:'2147483647',
    padding:'8px 11px', border:'1px solid #d7b45a', borderRadius:'5px',
    background:'#0d0b10', color:'#d7b45a', font:'bold 12px Arial,sans-serif',
    cursor:'pointer', boxShadow:'0 2px 8px #0008'
  });
  toggle.addEventListener('click', () => {
    enabled = !enabled;
    toggle.textContent = enabled ? 'FR ON' : 'FR OFF';
    if (enabled) scan(document.body); else restore();
  });

  function start() {
    if (!document.body) return;
    document.body.appendChild(toggle);
    scan(document.body);
    new MutationObserver(records => {
      if (!enabled) return;
      for (const record of records) {
        if (record.type === 'characterData') translateNode(record.target);
        for (const added of record.addedNodes) scan(added);
      }
    }).observe(document.body, {subtree:true,childList:true,characterData:true});
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, {once:true});
  } else start();
})();
