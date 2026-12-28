#include <stdio.h>
#include <stdlib.h>
#include <time.h>
#include <string.h>

int main() {
    int nbre, nb, tent;
    int valid;
    int mode, maxNombre, maxTentatives;
    char input[30];
    char again[10];

    srand(time(NULL));

    printf("=== BIENVENUE DANS LE JEU DE ELPIERRO_19 🎮 ===\n");

    do {
        // ================= MENU DES MODES ================= //
        do {
            printf("\nCHOISISSEZ UN MODE DE JEU :\n");
            printf("1 - Facile     (1 a 20, 5 tentatives)\n");
            printf("2 - Moyen      (1 a 50, 7 tentatives)\n");
            printf("3 - Difficile  (1 a 100, 10 tentatives)\n");
            printf("Votre choix : ");

            scanf("%s", input);

            if (sscanf(input, "%d", &mode) != 1) {
                printf("Erreur : vous devez entrer un NOMBRE (1, 2 ou 3).\n");
                mode = 0;
            } else if (mode < 1 || mode > 3) {
                printf("Erreur : le mode %d n'existe pas. Choisissez 1, 2 ou 3.\n", mode);
            }

        } while (mode < 1 || mode > 3);

        // ================= PARAMETRES DU MODE ================= //
        if (mode == 1) {
            maxNombre = 20;
            maxTentatives = 5;
        } else if (mode == 2) {
            maxNombre = 50;
            maxTentatives = 7;
        } else {
            maxNombre = 100;
            maxTentatives = 10;
        }

        nbre = rand() % maxNombre + 1;
        tent = 0;
        nb = -1;
 
        printf("\nJ'ai choisi un nombre entre 1 et %d.\n", maxNombre);
        printf("Vous avez %d tentatives.\n\n", maxTentatives);

        // ================= BOUCLE DU JEU ================= //
        while (nb != nbre && tent < maxTentatives) {

            do {
                valid = 0;
                printf("Entrez un nombre entre 1 et %d : ", maxNombre);
                scanf("%s", input);

                /* Cas 1 : pas un nombre */
                if (sscanf(input, "%d", &nb) != 1) {
                    printf("Erreur : '%s' n'est pas un nombre entier.\n", input);
                }
                /* Cas 2 : nombre hors intervalle */
                else if (nb < 1 || nb > maxNombre) {
                    printf("rreur : %d est hors de l'intervalle [1 ; %d].\n", nb, maxNombre);
                }
                /* Cas 3 : saisie correcte */
                else {
                    valid = 1;
                }

            } while (!valid);

            tent++;

            if (nb < nbre) {
                printf("Trop petit : le nombre est PLUS GRAND.\n");
            }
            else if (nb > nbre) {
                printf("Trop grand : le nombre est PLUS PETIT.\n");
            }

            if (tent == maxTentatives - 1 && nb != nbre) {
                printf("ATTENTION : il vous reste UNE SEULE tentative !\n");
            }
        }

        /* ================= RESULTAT ================= */
        if (nb == nbre) {
            if (tent == 1) {
                printf("\nINCROYABLE ! Trouvé du PREMIER coup !\n");
            } 
            else {
                printf("\nBravo ! Vous avez trouvé le nombre en %d tentative(s).\n", tent);
            }
        }
        else {
            printf("\nPerdu ! Le nombre correct etait : %d\n", nbre);
        }

        /* ================= REJOUER ================= */
        do {
            printf("\nVoulez-vous rejouer ? (oui / non) : ");
            scanf("%s", again);

            if (strcasecmp(again, "oui") != 0 && strcasecmp(again, "non") != 0) {
                printf("Erreur : réponse invalide. Tapez 'oui' ou 'non'.\n");
            }

        } while (strcasecmp(again, "oui") != 0 && strcasecmp(again, "non") != 0);

    } while (strcasecmp(again, "oui") == 0);

    printf("\nMERCI D'AVOIR JOUÉ A BIENTÔT !\n");

    return 0;
}
