// index.tsx
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Modal,
  Platform,
  SafeAreaView,
  ScrollView,
  Share,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

type Figure = {
  id: string;
  name_fr: string;
  name_en: string;
  explanation_fr: string;
  explanation_en: string;
  example_fr: string;
  example_en: string;
};

const FIGURES: Figure[] = [
  {
    id: 'f1',
    name_fr: 'Métaphore',
    name_en: 'Metaphor',
    explanation_fr:
      "Rapproche deux éléments sans outil de comparaison (comme 'comme'). Elle transforme l'un en l'autre pour créer une image.",
    explanation_en:
      "Compares two unlike things directly (without 'like' or 'as') to create an image or concept.",
    example_fr: "Cet homme est un lion au combat.",
    example_en: "That man is a lion in battle.",
  },
  {
    id: 'f2',
    name_fr: 'Comparaison',
    name_en: 'Simile',
    explanation_fr:
      "Rapproche deux éléments en utilisant un outil de comparaison (comme, tel que, semblable à...).",
    explanation_en:
      "Compares two things using words such as 'like' or 'as' to highlight similarity.",
    example_fr: "Il est courageux comme un lion.",
    example_en: "He is brave like a lion.",
  },
  {
    id: 'f3',
    name_fr: 'Hyperbole',
    name_en: 'Hyperbole',
    explanation_fr:
      "Exagération expressive pour renforcer une idée ou une émotion.",
    explanation_en:
      "Deliberate exaggeration used for emphasis or effect.",
    example_fr: "Je meurs de faim.",
    example_en: "I'm starving to death.",
  },
  {
    id: 'f4',
    name_fr: 'Personnification',
    name_en: 'Personification',
    explanation_fr:
      "Attribue des caractéristiques humaines à des objets, animaux ou idées.",
    explanation_en:
      "Assigns human traits or behaviors to non-human entities.",
    example_fr: "Le vent murmure dans les arbres.",
    example_en: "The wind whispers through the trees.",
  },
  {
    id: 'f5',
    name_fr: 'Antithèse',
    name_en: 'Antithesis',
    explanation_fr:
      "Rapproche deux idées opposées dans la même phrase pour créer un contraste fort.",
    explanation_en:
      "Places contrasting ideas close together to emphasize difference.",
    example_fr: "Il fait nuit et il fait jour dans son cœur.",
    example_en: "There is night and there is day in his heart.",
  },
  {
    id: 'f6',
    name_fr: 'Oxymore',
    name_en: 'Oxymoron',
    explanation_fr:
      "Associe deux termes contradictoires côte à côte pour produire une expression frappante.",
    explanation_en:
      "Joins contradictory terms together to produce a striking expression.",
    example_fr: "Une obscure clarté.",
    example_en: "A deafening silence.",
  },
  {
    id: 'f7',
    name_fr: 'Allégorie',
    name_en: 'Allegory',
    explanation_fr:
      "Récit ou image qui représente une idée abstraite à travers des personnages ou des éléments concrets.",
    explanation_en:
      "A narrative or image that represents abstract ideas via characters and events.",
    example_fr: "La Fable de La Fontaine (animaux représentant des caractères humains).",
    example_en: "Aesop's fables (animals representing human traits).",
  },
  {
    id: 'f8',
    name_fr: 'Ironie',
    name_en: 'Irony',
    explanation_fr:
      "Dire le contraire de ce que l'on pense, souvent pour critiquer ou faire rire.",
    explanation_en:
      "Saying the opposite of what you mean, often to criticize or amuse.",
    example_fr: "Quel temps merveilleux ! (alors qu'il pleut des cordes).",
    example_en: "What lovely weather! (when it is pouring rain).",
  },
  {
    id: 'f9',
    name_fr: 'Litote',
    name_en: 'Litotes',
    explanation_fr:
      "Atténue l'expression d'une idée en niant son contraire — souvent pour renforcer subtilement.",
    explanation_en:
      "Understates by negating the opposite, often ironically emphasizing a point.",
    example_fr: "Il n'est pas mauvais, ce film. (pour dire qu'il est bon)",
    example_en: "It's not bad, that movie. (meaning it's good)",
  },
  {
    id: 'f10',
    name_fr: 'Anaphore',
    name_en: 'Anaphora',
    explanation_fr:
      "Répétition d'un mot ou groupe de mots en tête de plusieurs phrases ou vers pour marteler une idée.",
    explanation_en:
      "Repetition of a word or phrase at the beginning of successive clauses to emphasize.",
    example_fr: "J'accuse... J'accuse... J'accuse... (répétition)",
    example_en: "I have a dream... I have a dream... (repetition)",
  },
  {
    id: 'f11',
    name_fr: 'Épiphore',
    name_en: 'Epiphora (Epistrophe)',
    explanation_fr:
      "Répétition d'un mot ou groupe de mots en fin de phrase ou de vers pour insister.",
    explanation_en:
      "Repetition of a word or phrase at the end of successive clauses for emphasis.",
    example_fr: "Il est venu, il a vu, il a vaincu.",
    example_en: "He came, he saw, he conquered.",
  },
  {
    id: 'f12',
    name_fr: 'Allitération',
    name_en: 'Alliteration',
    explanation_fr:
      "Répétition de sons consonantiques au début de mots rapprochés pour un effet sonore.",
    explanation_en:
      "Repetition of consonant sounds in neighboring words to create rhythm or emphasis.",
    example_fr: "Pour qui sont ces serpents qui sifflent sur vos têtes ?",
    example_en: "Peter Piper picked a peck of pickled peppers.",
  },
  {
    id: 'f13',
    name_fr: 'Assonance',
    name_en: 'Assonance',
    explanation_fr:
      "Répétition de voyelles ou de sonorités vocaliques pour un effet musical.",
    explanation_en:
      "Repetition of vowel sounds to create musicality or mood.",
    example_fr: "Les sanglots longs des violons de l’automne.",
    example_en: "The rain in Spain stays mainly in the plain.",
  },
  {
    id: 'f14',
    name_fr: 'Métonymie',
    name_en: 'Metonymy',
    explanation_fr:
      "Remplace un mot par un autre ayant avec lui une relation logique (contenant/contenu, auteur/œuvre...).",
    explanation_en:
      "Substitutes a term with another related concept (container for contained, author for work).",
    example_fr: "Boire un verre (pour boire le contenu du verre).",
    example_en: "The White House announced (meaning the President or administration).",
  },
  {
    id: 'f15',
    name_fr: 'Synecdoque',
    name_en: 'Synecdoche',
    explanation_fr:
      "Type particulier de métonymie où une partie représente le tout ou inversement.",
    explanation_en:
      "A form of metonymy where a part stands for the whole or vice versa.",
    example_fr: "Des voiles à l’horizon (pour désigner des bateaux entiers).",
    example_en: "All hands on deck (hands = sailors).",
  },
  {
    id: 'f16',
    name_fr: 'Euphémisme',
    name_en: 'Euphemism',
    explanation_fr:
      "Atténue une réalité choquante ou blessante par une expression moins forte.",
    explanation_en:
      "Softens a harsh or unpleasant reality with a milder phrase.",
    example_fr: "Il nous a quittés. (pour dire il est mort)",
    example_en: "He passed away. (instead of 'he died')",
  },
  {
    id: 'f17',
    name_fr: 'Parallélisme / Chiasme',
    name_en: 'Parallelism / Chiasmus',
    explanation_fr:
      "Répétition d'une même structure syntaxique (parallélisme) ; le chiasme croise l'ordre des éléments (ABBA).",
    explanation_en:
      "Repeats similar sentence structures (parallelism); chiasmus inverts structure (ABBA) for effect.",
    example_fr: "Il faut manger pour vivre et non pas vivre pour manger.",
    example_en: "Fair is foul, and foul is fair.",
  },
  {
    id: 'f18',
    name_fr: 'Hyperbate (Hyperbate)',
    name_en: 'Hyperbaton',
    explanation_fr:
      "Modification de l’ordre habituel des mots pour insister ou créer un rythme.",
    explanation_en:
      "Alters the normal word order to produce emphasis or rhythm.",
    example_fr: "De ses yeux jaillissaient les larmes.",
    example_en: "Bright was the day when she arrived.",
  },
  {
    id: 'f19',
    name_fr: 'Pléonasme',
    name_en: 'Pleonasm',
    explanation_fr:
      "Répétition inutile d'une idée par plusieurs mots — souvent pour renforcer ou par erreur stylistique.",
    explanation_en:
      "Use of more words than necessary, sometimes for emphasis (or redundancy).",
    example_fr: "Monter en haut, descendre en bas.",
    example_en: "I saw it with my own eyes.",
  },
  {
    id: 'f20',
    name_fr: 'Prétérition (Paralipse)',
    name_en: 'Paralipsis (Praeteritio)',
    explanation_fr:
      "Affirmer qu’on ne parlera pas d’un sujet tout en l’évoquant expressément — technique rhétorique.",
    explanation_en:
      "Claiming not to mention something while actually bringing it to attention — rhetorical move.",
    example_fr: "Je ne dirai pas que mon adversaire est incompétent…",
    example_en: "I won't mention that he was late... (but you do mention it).",
  },

  {
    id: 'f21',
    name_fr: 'Anadiplose',
    name_en: 'Anadiplosis',
    explanation_fr:
      "Répétition du dernier mot d'une phrase ou proposition au début de la suivante pour créer un lien ou un effet rythmique.",
    explanation_en:
      "Repetition of the last word of a clause at the start of the next clause for emphasis or rhythm.",
    example_fr: "La nuit tombe. Tombe la pluie.",
    example_en: "Fear leads to anger. Anger leads to hate.",
  },
  {
    id: 'f22',
    name_fr: 'Apostrophe',
    name_en: 'Apostrophe',
    explanation_fr:
      "S'adresse directement à une personne absente, un objet ou une idée comme s'ils étaient présents.",
    explanation_en:
      "Directly addresses someone absent, an object, or an abstract idea as if present.",
    example_fr: "Ô Mort, vieux capitaine !",
    example_en: "O Death, where is thy sting?",
  },
  {
    id: 'f23',
    name_fr: 'Chiasme',
    name_en: 'Chiasmus',
    explanation_fr:
      "Disposition croisée de mots ou d’idées dans une phrase selon le schéma ABBA.",
    explanation_en:
      "Reversal of structure in successive clauses (ABBA) to create emphasis or contrast.",
    example_fr: "Il faut manger pour vivre et non pas vivre pour manger.",
    example_en: "Fair is foul, and foul is fair.",
  },
  {
    id: 'f24',
    name_fr: 'Ellipse',
    name_en: 'Ellipsis',
    explanation_fr:
      "Omission volontaire d’un ou plusieurs mots dans une phrase sans altérer le sens.",
    explanation_en:
      "Deliberate omission of words that are implied by context.",
    example_fr: "Pierre mange des pommes, Paul des poires.",
    example_en: "I went to the park, she to the cinema.",
  },
  {
    id: 'f25',
    name_fr: 'Paronomase',
    name_en: 'Paronomasia',
    explanation_fr:
      "Rapprochement de mots aux sonorités proches mais aux sens différents pour créer un effet stylistique.",
    explanation_en:
      "Use of words that sound similar but have different meanings for stylistic effect.",
    example_fr: "Qui vole un œuf vole un bœuf.",
    example_en: "Time flies like an arrow; fruit flies like a banana.",
  },
  {
    id: 'f26',
    name_fr: 'Énumération',
    name_en: 'Enumeration',
    explanation_fr:
      "Succession de mots ou expressions pour détailler ou accentuer une idée.",
    explanation_en:
      "Listing words or phrases to emphasize or detail an idea.",
    example_fr: "Il avait faim, soif, sommeil, et froid.",
    example_en: "He bought apples, oranges, bananas, and grapes.",
  },
  {
    id: 'f27',
    name_fr: 'Question rhétorique',
    name_en: 'Rhetorical question',
    explanation_fr:
      "Pose une question dont la réponse est implicite pour renforcer l’argument ou l’effet dramatique.",
    explanation_en:
      "A question asked to make a point rather than to elicit an answer.",
    example_fr: "Qui pourrait croire cela ?",
    example_en: "Who could believe that?",
  },
  {
    id: 'f28',
    name_fr: 'Antiphrase',
    name_en: 'Antiphrasis',
    explanation_fr:
      "Exprime le contraire de ce que l’on pense, souvent de manière ironique.",
    explanation_en:
      "Saying the opposite of what is meant, often ironically.",
    example_fr: "Quel génie ! (pour un idiot)",
    example_en: "Great job! (for a failure)",
  },
  {
    id: 'f29',
    name_fr: 'Gradation',
    name_en: 'Gradation',
    explanation_fr:
      "Succession de termes ou d’idées allant du faible au fort ou inversement pour accentuer un effet.",
    explanation_en:
      "Series of words or ideas arranged in increasing or decreasing intensity.",
    example_fr: "Je meurs, je suis mort, je suis enterré.",
    example_en: "I came, I saw, I conquered.",
  },
  {
    id: 'f30',
    name_fr: 'Réification / Chosefaction',
    name_en: 'Reification',
    explanation_fr:
      "Attribuer à une idée abstraite les caractéristiques d’un objet concret.",
    explanation_en:
      "Treating an abstract concept as if it were a concrete object.",
    example_fr: "Le temps file.",
    example_en: "Time flies.",
  },
];

export default function FiguresApp() {
  const [lang, setLang] = useState<'fr' | 'en'>('fr');
  const [index, setIndex] = useState(0);
  const [showExplain, setShowExplain] = useState(false);
  const [favorites, setFavorites] = useState<Record<string, Figure>>({});
  const [showList, setShowList] = useState(false);
  const [query, setQuery] = useState('');

  const figures = useMemo(() => FIGURES, []);
  const current = figures[index];

  const next = () => {
    setShowExplain(false);
    setIndex((p) => (p + 1) % figures.length);
  };
  const prev = () => {
    setShowExplain(false);
    setIndex((p) => (p - 1 + figures.length) % figures.length);
  };
  const randomize = () => {
    setShowExplain(false);
    let r = Math.floor(Math.random() * figures.length);
    while (r === index) r = Math.floor(Math.random() * figures.length);
    setIndex(r);
  };
  const toggleFavorite = (f: Figure) => {
    setFavorites((prev) => {
      const copy = { ...prev };
      if (copy[f.id]) delete copy[f.id];
      else copy[f.id] = f;
      return copy;
    });
  };
  const shareFigure = async (f: Figure) => {
    const text =
      lang === 'fr'
        ? `${f.name_fr} — ${f.example_fr}\n\nExplication: ${f.explanation_fr}`
        : `${f.name_en} — ${f.example_en}\n\nExplanation: ${f.explanation_en}`;
    try {
      await Share.share({ message: text });
    } catch (e) {}
  };

  const filtered = figures.filter((f) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      f.name_fr.toLowerCase().includes(q) ||
      f.name_en.toLowerCase().includes(q) ||
      f.explanation_fr.toLowerCase().includes(q) ||
      f.explanation_en.toLowerCase().includes(q)
    );
  });

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Figures de Style</Text>
        <View style={styles.headerRight}>
          <TouchableOpacity
            style={[styles.langBtn, lang === 'fr' ? styles.langActive : undefined]}
            onPress={() => setLang('fr')}
          >
            <Text style={styles.langText}>FR</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.langBtn, lang === 'en' ? styles.langActive : undefined]}
            onPress={() => setLang('en')}
          >
            <Text style={styles.langText}>EN</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.favListBtn}
            onPress={() => setShowList(true)}
          >
            <Ionicons name="list" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      {/* APP TITLE (outside card) */}
      <Text style={styles.appTitle}>Figures de Style — L'Art du Langage</Text>

      {/* SEARCH */}
      <View style={styles.searchRow}>
        <Ionicons name="search" size={18} color="#93c5fd" />
        <TextInput
          placeholder={lang === 'fr' ? 'Rechercher...' : 'Search...'}
          placeholderTextColor="#93c5fd"
          value={query}
          onChangeText={setQuery}
          style={styles.searchInput}
        />
        <TouchableOpacity onPress={() => { setQuery(''); }}>
          <Ionicons name="close-circle" size={18} color="#93c5fd" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <Animated.View key={current.id} entering={FadeIn.springify().mass(0.6)}>
          <LinearGradient colors={['#0ea5e9', '#6366f1']} style={styles.card}>
            <Text style={styles.figureTitle}>
              {lang === 'fr' ? current.name_fr : current.name_en}
            </Text>

            <Text style={styles.explanationText}>
              {lang === 'fr' ? current.explanation_fr : current.explanation_en}
            </Text>

            <View style={styles.exampleBox}>
              <Text style={styles.exampleLabel}>{lang === 'fr' ? 'Exemple' : 'Example'}</Text>
              <Text style={styles.exampleText}>
                {lang === 'fr' ? current.example_fr : current.example_en}
              </Text>
            </View>

            <Text style={styles.authorNote}>
              {`${index + 1} / ${figures.length}`}
            </Text>

            {/* Controls */}
            <View style={styles.controlsRow}>
              <TouchableOpacity style={styles.controlBtn} onPress={prev}>
                <Ionicons name="arrow-back" size={18} color="#fff" />
                <Text style={styles.controlBtnText}>{lang === 'fr' ? 'Précédent' : 'Previous'}</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.controlBtnAccent} onPress={randomize}>
                <Ionicons name="shuffle" size={18} color="#fff" />
                <Text style={styles.controlBtnAccentText}>{lang === 'fr' ? 'Aléatoire' : 'Random'}</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.controlBtn} onPress={next}>
                <Text style={styles.controlBtnText}>{lang === 'fr' ? 'Suivant' : 'Next'}</Text>
                <Ionicons name="arrow-forward" size={18} color="#fff" />
              </TouchableOpacity>
            </View>

            {/* Actions */}
            <View style={styles.actionRow}>
              <TouchableOpacity
                style={styles.actionBtn}
                onPress={() => setShowExplain(true)}
              >
                <Ionicons name="information-circle-outline" size={18} color="#fff" />
                <Text style={styles.actionText}>{lang === 'fr' ? 'Détails' : 'Details'}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionBtn}
                onPress={() => toggleFavorite(current)}
              >
                <Ionicons
                  name={favorites[current.id] ? 'star' : 'star-outline'}
                  size={18}
                  color="#fff"
                />
                <Text style={styles.actionText}>
                  {favorites[current.id] ? (lang === 'fr' ? 'Retirer' : 'Remove') : (lang === 'fr' ? 'Favori' : 'Favorite')}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionBtn}
                onPress={() => shareFigure(current)}
              >
                <MaterialIcons name="share" size={18} color="#fff" />
                <Text style={styles.actionText}>{lang === 'fr' ? 'Partager' : 'Share'}</Text>
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </Animated.View>

        {/* LIST PREVIEW */}
        <View style={{ marginTop: 12 }}>
          <Text style={styles.sectionTitle}>{lang === 'fr' ? 'Liste rapide' : 'Quick list'}</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ paddingVertical: 10 }}>
            {figures.slice(0, 8).map((f) => (
              <TouchableOpacity
                key={f.id}
                style={styles.smallPill}
                onPress={() => {
                  const idx = figures.findIndex((x) => x.id === f.id);
                  if (idx >= 0) setIndex(idx);
                }}
              >
                <Text style={styles.smallPillText}>{lang === 'fr' ? f.name_fr : f.name_en}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </ScrollView>

      {/* DETAILS MODAL */}
      <Modal visible={showExplain} animationType="fade" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>
              {lang === 'fr' ? current.name_fr : current.name_en}
            </Text>
            <ScrollView style={{ maxHeight: 340 }}>
              <Text style={styles.modalTextTitle}>{lang === 'fr' ? 'Explication' : 'Explanation'}</Text>
              <Text style={styles.modalText}>{lang === 'fr' ? current.explanation_fr : current.explanation_en}</Text>

              <Text style={[styles.modalTextTitle, { marginTop: 12 }]}>{lang === 'fr' ? 'Exemple' : 'Example'}</Text>
              <Text style={styles.modalText}>{lang === 'fr' ? current.example_fr : current.example_en}</Text>
            </ScrollView>

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={[styles.modalBtn, { backgroundColor: '#1f2937' }]}
                onPress={() => setShowExplain(false)}
              >
                <Text style={styles.modalBtnText}>{lang === 'fr' ? 'Fermer' : 'Close'}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalBtn, { backgroundColor: '#2563eb' }]}
                onPress={() => {
                  setShowExplain(false);
                  shareFigure(current);
                }}
              >
                <Text style={styles.modalBtnText}>{lang === 'fr' ? 'Partager' : 'Share'}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* LIST / FAVORITES MODAL */}
      <Modal visible={showList} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={[styles.modal, { maxHeight: '85%' }]}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <Text style={styles.modalTitle}>{lang === 'fr' ? 'Figures de style' : 'Figures of Speech'}</Text>
              <TouchableOpacity onPress={() => setShowList(false)}>
                <Ionicons name="close" size={22} color="#071233" />
              </TouchableOpacity>
            </View>

            <Text style={{ marginBottom: 8, color: '#374151' }}>{lang === 'fr' ? 'Favoris' : 'Favorites'}</Text>
            <FlatList
              data={Object.values(favorites)}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.favCard}
                  onPress={() => {
                    const idx = figures.findIndex((f) => f.id === item.id);
                    if (idx >= 0) {
                      setIndex(idx);
                      setShowList(false);
                    }
                  }}
                >
                  <Text style={styles.favCardTitle}>{lang === 'fr' ? item.name_fr : item.name_en}</Text>
                </TouchableOpacity>
              )}
              ListEmptyComponent={<Text style={{ color: '#6b7280' }}>{lang === 'fr' ? 'Aucun favori' : 'No favorites'}</Text>}
            />

            <Text style={{ marginTop: 12, marginBottom: 8, color: '#374151' }}>{lang === 'fr' ? 'Toutes les figures' : 'All figures'}</Text>
            <FlatList
              data={filtered}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.listItem}
                  onPress={() => {
                    const idx = figures.findIndex((f) => f.id === item.id);
                    if (idx >= 0) {
                      setIndex(idx);
                      setShowList(false);
                    }
                  }}
                >
                  <View>
                    <Text style={styles.listItemTitle}>{lang === 'fr' ? item.name_fr : item.name_en}</Text>
                    <Text style={styles.listItemSubtitle} numberOfLines={2}>
                      {lang === 'fr' ? item.explanation_fr : item.explanation_en}
                    </Text>
                  </View>
                  <TouchableOpacity onPress={() => toggleFavorite(item)}>
                    <Ionicons name={favorites[item.id] ? 'star' : 'star-outline'} size={22} color="#2563eb" />
                  </TouchableOpacity>
                </TouchableOpacity>
              )}
              ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0b1220' },

  header: {
    paddingTop: Platform.OS === 'ios' ? 18 : StatusBar.currentHeight || 18,
    paddingBottom: 12,
    paddingHorizontal: 16,
    backgroundColor: '#071233',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: { color: '#fff', fontSize: 18, fontWeight: '700' },
  headerRight: { flexDirection: 'row', alignItems: 'center' },
  langBtn: {
    padding: 6,
    borderRadius: 8,
    borderWidth: 0,
    marginLeft: 8,
    backgroundColor: 'transparent',
  },
  langActive: { backgroundColor: '#2563eb' },
  langText: { color: '#fff', fontWeight: '700' },
  favListBtn: {
    marginLeft: 10,
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#f59e0b',
  },

  appTitle: {
    textAlign: 'center',
    color: '#93c5fd',
    fontSize: 20,
    fontWeight: '800',
    marginTop: 18,
    marginBottom: 8,
  },

  searchRow: {
    marginHorizontal: 20,
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#083344',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: '#071833',
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    color: '#93c5fd',
    fontWeight: '600',
  },

  container: { padding: 20, paddingBottom: 40 },
  card: {
    borderRadius: 14,
    padding: 18,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 6,
    marginTop: 40,
  },
  figureTitle: {
    color: '#041224',
    fontSize: 22,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: 10,
  },
  explanationText: {
    color: '#f5f3f0ff',
    fontSize: 19,

    lineHeight: 26,
    textAlign: 'center',
    marginBottom: 12,
  },
  exampleBox: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  
  },
  exampleLabel: {
    fontSize: 19,
    color: '#fcf95aff',
    fontWeight: '800',
    marginBottom: 6,
  },
  exampleText: {
    color: '#f8fafc',
    fontStyle: 'italic',
    fontSize: 17,
  },
  authorNote: { textAlign: 'center', color: '#d7f4f7ff', marginTop: 8, fontWeight: '700' },

  controlsRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 },
  controlBtn: { flex: 1, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', padding: 10, marginHorizontal: 6, borderRadius: 10, backgroundColor: '#0b2740' },
  controlBtnText: { color: '#fff', marginLeft: 6, fontWeight: '700' },
  controlBtnAccent: { flex: 1, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', padding: 10, marginHorizontal: 6, borderRadius: 10, backgroundColor: '#1e3a8a' },
  controlBtnAccentText: { color: '#fff', marginLeft: 6, fontWeight: '700' },

  actionRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  actionBtn: { flex: 1, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', padding: 12, marginHorizontal: 6, borderRadius: 10, backgroundColor: '#083344' },
  actionText: { color: '#fff', marginLeft: 8, fontWeight: '700' },

  sectionTitle: { color: '#c7d2fe', fontWeight: '800', marginBottom: 6 },

  smallPill: { paddingVertical: 8, paddingHorizontal: 12, backgroundColor: '#082f4a', borderRadius: 20, marginRight: 8 },
  smallPillText: { color: '#c7d2fe', fontWeight: '700' },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(3,7,18,0.7)', justifyContent: 'center', alignItems: 'center', padding: 20 },
  modal: { width: '100%', maxWidth: 900, backgroundColor: '#fff', borderRadius: 12, padding: 16 },
  modalTitle: { fontSize: 18, fontWeight: '900', marginBottom: 6, color: '#071233' },
  modalTextTitle: { fontSize: 14, fontWeight: '800', marginBottom: 4, color: '#0f172a' },
  modalText: { color: '#111827', fontSize: 15, lineHeight: 22 },

  modalActions: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 12, gap: 8 },
  modalBtn: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: 10, marginLeft: 8 },
  modalBtnText: { color: '#fff', fontWeight: '700' },

  favCard: { padding: 12, backgroundColor: '#eef2ff', borderRadius: 10, marginRight: 8, minWidth: 120 },
  favCardTitle: { color: '#0f172a', fontWeight: '800' },

  listItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 10, backgroundColor: '#f8fafc', borderRadius: 10 },
  listItemTitle: { fontWeight: '800', color: '#071233' },
  listItemSubtitle: { color: '#475569', marginTop: 4, maxWidth: 260 },
});
