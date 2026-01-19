[33mcommit 3e27292fc1a87383191c51cba49671f422842714[m[33m ([m[1;36mHEAD[m[33m -> [m[1;32mmain[m[33m)[m
Author: MangiKim-bio <aksrl08940@daum.net>
Date:   Fri Jan 2 13:12:22 2026 +0900

    Prepare PlantGATA for GitHub Pages deployment

 package-lock.json | 311 [32m++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++[m
 package.json      |   6 [32m+++[m[31m-[m
 2 files changed, 316 insertions(+), 1 deletion(-)

[33mcommit 89f1f99290e430b3e31a4aa83974d20d5b1bd549[m
Author: Mangi Kim <aksrl08940@daum.net>
Date:   Fri Jan 2 12:43:25 2026 +0900

    Initial commit of PlantGATA website

 .gitignore                                                   |      24 [32m+[m
 README.md                                                    |      12 [32m+[m
 eslint.config.js                                             |      33 [32m+[m
 index.html                                                   |      13 [32m+[m
 package-lock.json                                            |    5196 [32m+[m
 package.json                                                 |      36 [32m+[m
 postcss.config.cjs                                           |       6 [32m+[m
 public/images/Actinidia_chinensis.jpg                        |     Bin [31m0[m -> [32m54921[m bytes
 public/images/Aegilops_umbellulata.png                       |     Bin [31m0[m -> [32m73425[m bytes
 public/images/Aethionema_arabicum.jpg                        |     Bin [31m0[m -> [32m65533[m bytes
 public/images/Amaranthus_hypochondriacus.jpg                 |     Bin [31m0[m -> [32m150838[m bytes
 public/images/Amborella_trichopoda.jpg                       |     Bin [31m0[m -> [32m44868[m bytes
 public/images/Ananas_comosus.jpg                             |     Bin [31m0[m -> [32m58614[m bytes
 public/images/Aquilegia_coerulea.jpg                         |     Bin [31m0[m -> [32m180893[m bytes
 public/images/Arabidopsis_halleri.JPG                        |     Bin [31m0[m -> [32m134578[m bytes
 public/images/Arabidopsis_lyrata.jpg                         |     Bin [31m0[m -> [32m166866[m bytes
 public/images/Arabidopsis_thaliana.jpg                       |     Bin [31m0[m -> [32m45620[m bytes
 public/images/Arabis_alpina.jpg                              |     Bin [31m0[m -> [32m98803[m bytes
 public/images/Arachis_hypogaea_Line8.jpg                     |     Bin [31m0[m -> [32m145310[m bytes
 public/images/Asparagus_officinalis.jpg                      |     Bin [31m0[m -> [32m62481[m bytes
 public/images/Avena_sativa_OT3098.jpg                        |     Bin [31m0[m -> [32m165472[m bytes
 public/images/Avena_sativa_Sang.jpg                          |     Bin [31m0[m -> [32m165472[m bytes
 public/images/Beta_vulgaris_ssp._vulgaris.jpg                |     Bin [31m0[m -> [32m43443[m bytes
 public/images/Betula_platyphylla.jpg                         |     Bin [31m0[m -> [32m172446[m bytes
 public/images/Boechera_stricta.jpg                           |     Bin [31m0[m -> [32m90346[m bytes
 public/images/Brachypodium_distachyon.jpg                    |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_ABR2.jpg               |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_ABR3.jpg               |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_ABR4.jpg               |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_ABR5.jpg               |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_ABR6.jpg               |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_ABR7.jpg               |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_ABR8.jpg               |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_ABR9.jpg               |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_Adi-10.jpg             |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_Adi-12.jpg             |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_Adi-2.jpg              |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_Arn1.jpg               |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_Bd1-1.jpg              |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_Bd18-1.jpg             |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_Bd2-3.jpg              |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_Bd21-3.jpg             |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_Bd21_AnntCtrl.jpg      |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_Bd21_AsmbCtrl.jpg      |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_Bd29-1.jpg             |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_Bd3-1.jpg              |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_Bd30-1.jpg             |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_BdTR10c.jpg            |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_BdTR11a.jpg            |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_BdTR11g.jpg            |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_BdTR11i.jpg            |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_BdTR12c.jpg            |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_BdTR13a.jpg            |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_BdTR13c.jpg            |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_BdTR1i.jpg             |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_BdTR2b.jpg             |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_BdTR2g.jpg             |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_BdTR3c.jpg             |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_BdTR5i.jpg             |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_BdTR7a.jpg             |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_BdTR8i.jpg             |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_BdTR9k.jpg             |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_Bis-1.jpg              |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_Foz1.jpg               |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_Gaz-8.jpg              |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_Jer1.jpg               |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_Kah-1.jpg              |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_Kah-5.jpg              |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_Koz-1.jpg              |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_Koz-3.jpg              |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_Luc1.jpg               |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_Mig3.jpg               |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_Mon3.jpg               |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_Mur1.jpg               |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_Per1.jpg               |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_Ron2.jpg               |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_S8iic.jpg              |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_Sig2.jpg               |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_Tek-2.jpg              |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_Tek-4.jpg              |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brachypodium_distachyon_Uni2.jpg               |     Bin [31m0[m -> [32m102277[m bytes
 public/images/Brassica_juncea.jpg                            |     Bin [31m0[m -> [32m47240[m bytes
 public/images/Brassica_napus.jpg                             |     Bin [31m0[m -> [32m43762[m bytes
 public/images/Brassica_oleracea_capitata.jpg                 |     Bin [31m0[m -> [32m123206[m bytes
 public/images/Brassica_rapa_FPsc.jpg                         |     Bin [31m0[m -> [32m138086[m bytes
 public/images/Cajanus_cajan.png                              |     Bin [31m0[m -> [32m66783[m bytes
 public/images/Camelina_sativa_var._DH55.jpg                  |     Bin [31m0[m -> [32m79423[m bytes
 public/images/Cannabis_sativa_female.jpg                     |     Bin [31m0[m -> [32m133416[m bytes
 public/images/Capsella_rubella.jpg                           |     Bin [31m0[m -> [32m56097[m bytes
 public/images/Capsicum_annuum.jpg                            |     Bin [31m0[m -> [32m112475[m bytes
 public/images/Carica_papaya.jpg                              |     Bin [31m0[m -> [32m146082[m bytes
 public/images/Carya_illinoinensis.jpg                        |     Bin [31m0[m -> [32m203440[m bytes
 public/images/Carya_illinoinensis_Elliott.jpg                |     Bin [31m0[m -> [32m203440[m bytes
 public/images/Carya_illinoinensis_Lakota.jpg                 |     Bin [31m0[m -> [32m203440[m bytes
 public/images/Carya_illinoinensis_Pawnee.jpg                 |     Bin [31m0[m -> [32m203440[m bytes
 public/images/Ceratodon_purpureus_GG1.jpeg                   |     Bin [31m0[m -> [32m37931[m bytes
 public/images/Ceratodon_purpureus_R40.jpeg                   |     Bin [31m0[m -> [32m37931[m bytes
 public/images/Ceratopteris_richardii.jpg                     |     Bin [31m0[m -> [32m38413[m bytes
 public/images/Chara_braunii.JPG                              |     Bin [31m0[m -> [32m56068[m bytes
 public/images/Chenopodium_quinoa.jpg                         |     Bin [31m0[m -> [32m124398[m bytes
 public/images/Chlamydomonas_reinhardtii_CC-4532.jpg          |     Bin [31m0[m -> [32m78876[m bytes
 public/images/Chondrus crispus.jpg                           |     Bin [31m0[m -> [32m97670[m bytes
 public/images/Cicer_arietinum.jpg                            |     Bin [31m0[m -> [32m11432[m bytes
 public/images/Cinnamomum_kanehirae.jpg                       |     Bin [31m0[m -> [32m64904[m bytes
 public/images/Citrullus_lanatus.jpg                          |     Bin [31m0[m -> [32m141409[m bytes
 public/images/Citrus_clementina.jpg                          |     Bin [31m0[m -> [32m42518[m bytes
 public/images/Citrus_sinensis.jpg                            |     Bin [31m0[m -> [32m47947[m bytes
 public/images/Coffea_arabica.jpg                             |     Bin [31m0[m -> [32m64795[m bytes
 public/images/Coffea_canephora.jpg                           |     Bin [31m0[m -> [32m63590[m bytes
 public/images/Corchorus_capsularis.png                       |     Bin [31m0[m -> [32m164789[m bytes
 public/images/Corylus_americana_var._rush.jpg                |     Bin [31m0[m -> [32m41057[m bytes
 public/images/Corylus_americana_var._winkler.jpg             |     Bin [31m0[m -> [32m41057[m bytes
 public/images/Corylus_avellana.jpg                           |     Bin [31m0[m -> [32m30998[m bytes
 public/images/Corymbia_citriodora.jpg                        |     Bin [31m0[m -> [32m197279[m bytes
 public/images/Cucumis_melo.jpg                               |     Bin [31m0[m -> [32m77340[m bytes
 public/images/Cucumis_sativus.jpg                            |     Bin [31m0[m -> [32m145607[m bytes
 public/images/Cyanidioschyzon_merolae.jpg                    |     Bin [31m0[m -> [32m31715[m bytes
 public/images/Cynara_cardunculus.jpg                         |     Bin [31m0[m -> [32m88667[m bytes
 public/images/Daucus_carota_subsp._sativus.jpg               |     Bin [31m0[m -> [32m39928[m bytes
 public/images/Digitaria_exilis.jpg                           |     Bin [31m0[m -> [32m81067[m bytes
 public/images/Dioscorea_alata.jpg                            |     Bin [31m0[m -> [32m34222[m bytes
 public/images/Dioscorea_rotundata.jpg                        |     Bin [31m0[m -> [32m37349[m bytes
 public/images/Dunaliella_salina.jpg                          |     Bin [31m0[m -> [32m72046[m bytes
 public/images/Echinochloa_crus-galli.jpg                     |     Bin [31m0[m -> [32m108180[m bytes
 public/images/Eleusine_coracana.jpg                          |     Bin [31m0[m -> [32m76516[m bytes
 public/images/Eragrostis_curvula.jpg                         |     Bin [31m0[m -> [32m161749[m bytes
 public/images/Eragrostis_tef.jpg                             |     Bin [31m0[m -> [32m58125[m bytes
 public/images/Eucalyptus_grandis.jpg                         |     Bin [31m0[m -> [32m155151[m bytes
 public/images/Ficus_carica.jpg                               |     Bin [31m0[m -> [32m137154[m bytes
 public/images/Fragaria_vesca.jpg                             |     Bin [31m0[m -> [32m129767[m bytes
 public/images/Fraxinus_excelsior.jpg                         |     Bin [31m0[m -> [32m60125[m bytes
 public/images/Galdieria_sulphuraria.jpg                      |     Bin [31m0[m -> [32m13970[m bytes
 public/images/Glycine_max_Wm82_ISU-01.jpg                    |     Bin [31m0[m -> [32m86827[m bytes
 public/images/Glycine_soja.JPG                               |     Bin [31m0[m -> [32m53801[m bytes
 public/images/Gossypium_barbadense.jpg                       |     Bin [31m0[m -> [32m31192[m bytes
 public/images/Gossypium_darwinii.jpg                         |     Bin [31m0[m -> [32m30875[m bytes
 public/images/Gossypium_hirsutum.JPG                         |     Bin [31m0[m -> [32m34153[m bytes
 public/images/Gossypium_mustelinum.png                       |     Bin [31m0[m -> [32m534298[m bytes
 public/images/Gossypium_tomentosum.jpg                       |     Bin [31m0[m -> [32m66926[m bytes
 public/images/Helianthus_annuus.jpg                          |     Bin [31m0[m -> [32m71014[m bytes
 public/images/Hordeum_vulgare.jpg                            |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_10TJ18.jpg                     |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_Aizu6.jpg                      |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_Akashinriki.jpg                |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_Barke.jpg                      |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_Bonus.jpg                      |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_Bowman.jpg                     |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_ChikurinIbaraki.jpg            |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_FT11.jpg                       |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_FT144.jpg                      |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_FT262.jpg                      |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_FT286.jpg                      |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_FT333.jpg                      |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_FT628.jpg                      |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_FT67.jpg                       |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_FT880.jpg                      |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_Foma.jpg                       |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_GoldenPromise.jpg              |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HID055.jpg                     |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HID101.jpg                     |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HID249.jpg                     |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HID357.jpg                     |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HID380.jpg                     |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HOR10096.jpg                   |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HOR10350.jpg                   |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HOR10892.jpg                   |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HOR1168.jpg                    |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HOR12184.jpg                   |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HOR12541.jpg                   |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HOR13594.jpg                   |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HOR13663.jpg                   |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HOR13821.jpg                   |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HOR13942.jpg                   |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HOR14061.jpg                   |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HOR14121.jpg                   |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HOR14273.jpg                   |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HOR1702.jpg                    |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HOR18321.jpg                   |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HOR19184.jpg                   |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HOR21256.jpg                   |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HOR21322.jpg                   |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HOR21595.jpg                   |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HOR21599.jpg                   |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HOR2180.jpg                    |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HOR2779.jpg                    |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HOR2830.jpg                    |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HOR3081.jpg                    |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HOR3365.jpg                    |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HOR3474.jpg                    |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HOR4224.jpg                    |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HOR495.jpg                     |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HOR6220.jpg                    |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HOR7172.jpg                    |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HOR7385.jpg                    |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HOR7552.jpg                    |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HOR8117.jpg                    |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HOR8148.jpg                    |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HOR9043.jpg                    |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_HOR9972.jpg                    |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_Hockett.jpg                    |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_Igri.jpg                       |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_Maximus.jpg                    |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_Morex.jpg                      |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_OUN333.jpg                     |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_RGTPlanet.jpg                  |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_TRITEX.jpg                     |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_WBDC078.jpg                    |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_WBDC103.jpg                    |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_WBDC133.jpg                    |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_WBDC184.jpg                    |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_WBDC199.jpg                    |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_WBDC207.jpg                    |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_WBDC237.jpg                    |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_WBDC348.jpg                    |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_WBDC349.jpg                    |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_ZDM01467.jpg                   |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Hordeum_vulgare_ZDM02064.jpg                   |     Bin [31m0[m -> [32m60346[m bytes
 public/images/Ipomoea_triloba.jpg                            |     Bin [31m0[m -> [32m44033[m bytes
 public/images/Juglans_regia.JPG                              |     Bin [31m0[m -> [32m83227[m bytes
 public/images/Kalanchoe_fedtschenkoi.jpg                     |     Bin [31m0[m -> [32m77664[m bytes
 public/images/Lactuca_sativa.jpg                             |     Bin [31m0[m -> [32m110512[m bytes
 public/images/Lathyrus_sativus.JPG                           |     Bin [31m0[m -> [32m76013[m bytes
 public/images/Leersia_perrieri.jpg                           |     Bin [31m0[m -> [32m35130[m bytes
 public/images/Lens_culinaris.png                             |     Bin [31m0[m -> [32m243904[m bytes
 public/images/Linum_usitatissimum.jpg                        |     Bin [31m0[m -> [32m107740[m bytes
 public/images/Lolium_perenne.jpg                             |     Bin [31m0[m -> [32m118647[m bytes
 public/images/Lotus_japonicus.jpg                            |     Bin [31m0[m -> [32m31940[m bytes
 public/images/Lupinus_albus.jpg                              |     Bin [31m0[m -> [32m131197[m bytes
 public/images/Lupinus_angustifolius.jpg                      |     Bin [31m0[m -> [32m101534[m bytes
 public/images/Malus_domestica.jpg                            |     Bin [31m0[m -> [32m42609[m bytes
 public/images/Manihot_esculenta.jpg                          |     Bin [31m0[m -> [32m55317[m bytes
 public/images/Marchantia_polymorpha.JPG                      |     Bin [31m0[m -> [32m42602[m bytes
 public/images/Medicago_truncatula.jpg                        |     Bin [31m0[m -> [32m21872[m bytes
 public/images/Micromonas_pusilla_CCMP1545.jpg                |     Bin [31m0[m -> [32m50441[m bytes
 public/images/Mimulus_guttatus.JPG                           |     Bin [31m0[m -> [32m89385[m bytes
 public/images/Miscanthus_sinensis.jpg                        |     Bin [31m0[m -> [32m97876[m bytes
 public/images/Musa_acuminata.jpg                             |     Bin [31m0[m -> [32m73468[m bytes
 public/images/Nicotiana_attenuata.jpg                        |     Bin [31m0[m -> [32m47763[m bytes
 public/images/Nymphaea_colorata.jpg                          |     Bin [31m0[m -> [32m38170[m bytes
 public/images/Olea_europaea_var._sylvestris.jpg              |     Bin [31m0[m -> [32m54567[m bytes
 public/images/Oryza_glaberrima.jpg                           |     Bin [31m0[m -> [32m28733[m bytes
 public/images/Oryza_glumipatula.jpg                          |     Bin [31m0[m -> [32m167783[m bytes
 public/images/Oryza_longistaminata.jpg                       |     Bin [31m0[m -> [32m93004[m bytes
 public/images/Oryza_meridionalis.jpg                         |     Bin [31m0[m -> [32m167783[m bytes
 public/images/Oryza_nivara.jpg                               |     Bin [31m0[m -> [32m167783[m bytes
 public/images/Oryza_rufipogon.jpg                            |     Bin [31m0[m -> [32m167783[m bytes
 public/images/Oryza_sativa.jpg                               |     Bin [31m0[m -> [32m76420[m bytes
 public/images/Oryza_sativa_Indica.jpg                        |     Bin [31m0[m -> [32m76420[m bytes
 public/images/Oryza_sativa_Indica_var._GobolSail.jpg         |     Bin [31m0[m -> [32m76420[m bytes
 public/images/Oryza_sativa_Indica_var._Gobol_Sail.jpg        |     Bin [31m0[m -> [32m76420[m bytes
 public/images/Oryza_sativa_Indica_var._IR64.jpg              |     Bin [31m0[m -> [32m76420[m bytes
 public/images/Oryza_sativa_Indica_var._Khao_Yai_Guang.jpg    |     Bin [31m0[m -> [32m76420[m bytes
 public/images/Oryza_sativa_Indica_var._Larha_Mugad.jpg       |     Bin [31m0[m -> [32m76420[m bytes
 public/images/Oryza_sativa_Indica_var._Lima.jpg              |     Bin [31m0[m -> [32m76420[m bytes
 public/images/Oryza_sativa_Indica_var._Liu_Xu.jpg            |     Bin [31m0[m -> [32m76420[m bytes
 public/images/Oryza_sativa_Indica_var._Minghui_63.jpg        |     Bin [31m0[m -> [32m76420[m bytes
 public/images/Oryza_sativa_Indica_var._PR106.jpg             |     Bin [31m0[m -> [32m76420[m bytes
 public/images/Oryza_sativa_Indica_var._Zhenshan_97.jpg       |     Bin [31m0[m -> [32m76420[m bytes
 public/images/Oryza_sativa_Japonica.jpg                      |     Bin [31m0[m -> [32m76420[m bytes
 public/images/Oryza_sativa_Japonica_var._Azucena.jpg         |     Bin [31m0[m -> [32m76420[m bytes
 public/images/Oryza_sativa_Japonica_var._Chao_Meo.jpg        |     Bin [31m0[m -> [32m76420[m bytes
 public/images/Oryza_sativa_Japonica_var._Ketan_Nangka.jpg    |     Bin [31m0[m -> [32m76420[m bytes
 public/images/Oryza_sativa_circum-Aus1_var._N22.jpg          |     Bin [31m0[m -> [32m76420[m bytes
 public/images/Oryza_sativa_circum-Aus2_var._Natel_Boro.jpg   |     Bin [31m0[m -> [32m76420[m bytes
 public/images/Oryza_sativa_circum-Basmati_var._ARC_10497.jpg |     Bin [31m0[m -> [32m76420[m bytes
 public/images/Panicum_virgatum.jpg                           |     Bin [31m0[m -> [32m63105[m bytes
 public/images/Papaver_somniferum.jpg                         |     Bin [31m0[m -> [32m56009[m bytes
 public/images/Paspalum_vaginatum.jpg                         |     Bin [31m0[m -> [32m36301[m bytes
 public/images/Phaseolus_acutifolius.jpg                      |     Bin [31m0[m -> [32m35493[m bytes
 public/images/Phaseolus_acutifolius_WLD.jpg                  |     Bin [31m0[m -> [32m35493[m bytes
 public/images/Phaseolus_lunatus.jpg                          |     Bin [31m0[m -> [32m32618[m bytes
 public/images/Phaseolus_vulgaris.jpg                         |     Bin [31m0[m -> [32m107515[m bytes
 public/images/Physcomitrium_patens.jpg                       |     Bin [31m0[m -> [32m67407[m bytes
 public/images/Pistacia_vera.jpg                              |     Bin [31m0[m -> [32m57547[m bytes
 public/images/Pisum_sativum.jpg                              |     Bin [31m0[m -> [32m74016[m bytes
 public/images/Poncirus_trifoliata.jpg                        |     Bin [31m0[m -> [32m89883[m bytes
 public/images/Populus_trichocarpa.jpg                        |     Bin [31m0[m -> [32m125583[m bytes
 public/images/Populus_trichocarpa_Stettler14.jpg             |     Bin [31m0[m -> [32m125583[m bytes
 public/images/Porphyra_umbilicalis.jpg                       |     Bin [31m0[m -> [32m19738[m bytes
 public/images/Portulaca_amilis.jpg                           |     Bin [31m0[m -> [32m75539[m bytes
 public/images/Prunus_avium.jpg                               |     Bin [31m0[m -> [32m117960[m bytes
 public/images/Prunus_dulcis.jpg                              |     Bin [31m0[m -> [32m43220[m bytes
 public/images/Prunus_persica.jpg                             |     Bin [31m0[m -> [32m126736[m bytes
 public/images/Quercus_lobata.jpg                             |     Bin [31m0[m -> [32m61901[m bytes
 public/images/Quercus_rubra.jpg                              |     Bin [31m0[m -> [32m148193[m bytes
 public/images/Quercus_suber.jpg                              |     Bin [31m0[m -> [32m60964[m bytes
 public/images/Ricinus_communis.jpg                           |     Bin [31m0[m -> [32m100925[m bytes
 public/images/Rosa_chinensis.jpg                             |     Bin [31m0[m -> [32m43245[m bytes
 public/images/Salix_purpurea.jpg                             |     Bin [31m0[m -> [32m115882[m bytes
 public/images/Salix_purpurea_Fish_Creek.jpg                  |     Bin [31m0[m -> [32m115882[m bytes
 public/images/Saponaria_officinalis.jpg                      |     Bin [31m0[m -> [32m53673[m bytes
 public/images/Secale_cereale.jpg                             |     Bin [31m0[m -> [32m55645[m bytes
 public/images/Selaginella_moellendorffii.jpg                 |     Bin [31m0[m -> [32m207527[m bytes
 public/images/Sesamum_indicum.jpg                            |     Bin [31m0[m -> [32m58261[m bytes
 public/images/Setaria_italica.jpg                            |     Bin [31m0[m -> [32m50827[m bytes
 public/images/Setaria_viridis.jpg                            |     Bin [31m0[m -> [32m100421[m bytes
 public/images/Sisymbrium_irio.jpg                            |     Bin [31m0[m -> [32m62386[m bytes
 public/images/Solanum_lycopersicum.jpg                       |     Bin [31m0[m -> [32m27485[m bytes
 public/images/Solanum_lycopersicum_ITAG.jpg                  |     Bin [31m0[m -> [32m27485[m bytes
 public/images/Solanum_tuberosum.jpg                          |     Bin [31m0[m -> [32m60955[m bytes
 public/images/Solanum_tuberosum_RH89-039-16.jpg              |     Bin [31m0[m -> [32m60955[m bytes
 public/images/Sorghum_bicolor_Rio.jpg                        |     Bin [31m0[m -> [32m108772[m bytes
 public/images/Sphagnum_fallax.jpeg                           |     Bin [31m0[m -> [32m78952[m bytes
 public/images/Sphagnum_magellanicum.jpeg                     |     Bin [31m0[m -> [32m72601[m bytes
 public/images/Spinacia_oleracea.jpg                          |     Bin [31m0[m -> [32m75231[m bytes
 public/images/Spirodela_polyrhiza.jpg                        |     Bin [31m0[m -> [32m88848[m bytes
 public/images/Theobroma_cacao.jpg                            |     Bin [31m0[m -> [32m117761[m bytes
 public/images/Theobroma_cacao_Belizian_Criollo_B97-61B2.jpg  |     Bin [31m0[m -> [32m117761[m bytes
 public/images/Theobroma_cacao_Matina_1-6.jpg                 |     Bin [31m0[m -> [32m117761[m bytes
 public/images/Thinopyrum_intermedium.jpg                     |     Bin [31m0[m -> [32m97026[m bytes
 public/images/Thlaspi_arvense_var._AK34W.jpeg                |     Bin [31m0[m -> [32m60563[m bytes
 public/images/Thlaspi_arvense_var._Ames_32873.jpeg           |     Bin [31m0[m -> [32m60563[m bytes
 public/images/Thlaspi_arvense_var._LorettoMN.jpeg            |     Bin [31m0[m -> [32m60563[m bytes
 public/images/Thlaspi_arvense_var._MN106.jpeg                |     Bin [31m0[m -> [32m60563[m bytes
 public/images/Thlaspi_arvense_var._MN134.jpeg                |     Bin [31m0[m -> [32m60563[m bytes
 public/images/Thlaspi_arvense_var._PI650286.jpeg             |     Bin [31m0[m -> [32m60563[m bytes
 public/images/Thlaspi_arvense_var._Tibet33.jpeg              |     Bin [31m0[m -> [32m60563[m bytes
 public/images/Thuja_plicata.jpg                              |     Bin [31m0[m -> [32m131366[m bytes
 public/images/Trifolium_pratense.jpg                         |     Bin [31m0[m -> [32m41324[m bytes
 public/images/Triticum_aestivum.jpg                          |     Bin [31m0[m -> [32m59224[m bytes
 public/images/Triticum_aestivum_Arinalrfor.jpg               |     Bin [31m0[m -> [32m59224[m bytes
 public/images/Triticum_aestivum_Cadenza.jpg                  |     Bin [31m0[m -> [32m59224[m bytes
 public/images/Triticum_aestivum_Claire.jpg                   |     Bin [31m0[m -> [32m59224[m bytes
 public/images/Triticum_aestivum_Jagger.jpg                   |     Bin [31m0[m -> [32m59224[m bytes
 public/images/Triticum_aestivum_Julius.jpg                   |     Bin [31m0[m -> [32m59224[m bytes
 public/images/Triticum_aestivum_Kariega.jpg                  |     Bin [31m0[m -> [32m59224[m bytes
 public/images/Triticum_aestivum_Lancer.jpg                   |     Bin [31m0[m -> [32m59224[m bytes
 public/images/Triticum_aestivum_Landmark.jpg                 |     Bin [31m0[m -> [32m59224[m bytes
 public/images/Triticum_aestivum_Mace.jpg                     |     Bin [31m0[m -> [32m59224[m bytes
 public/images/Triticum_aestivum_Paragon.jpg                  |     Bin [31m0[m -> [32m59224[m bytes
 public/images/Triticum_aestivum_Refseqv2.jpg                 |     Bin [31m0[m -> [32m59224[m bytes
 public/images/Triticum_aestivum_Renan.jpg                    |     Bin [31m0[m -> [32m59224[m bytes
 public/images/Triticum_aestivum_Robigus.jpg                  |     Bin [31m0[m -> [32m59224[m bytes
 public/images/Triticum_aestivum_Stanley.jpg                  |     Bin [31m0[m -> [32m59224[m bytes
 public/images/Triticum_aestivum_Sy_Mattis.jpg                |     Bin [31m0[m -> [32m59224[m bytes
 public/images/Triticum_aestivum_Weebill.jpg                  |     Bin [31m0[m -> [32m59224[m bytes
 public/images/Triticum_dicoccoides.jpg                       |     Bin [31m0[m -> [32m81737[m bytes
 public/images/Triticum_spelta.jpg                            |     Bin [31m0[m -> [32m30542[m bytes
 public/images/Triticum_timopheevii.jpg                       |     Bin [31m0[m -> [32m59320[m bytes
 public/images/Triticum_turgidum.jpg                          |     Bin [31m0[m -> [32m124499[m bytes
 public/images/Triticum_urartu.png                            |     Bin [31m0[m -> [32m63498[m bytes
 public/images/Vaccinium_darrowii.jpg                         |     Bin [31m0[m -> [32m155687[m bytes
 public/images/Vicia_faba.jpg                                 |     Bin [31m0[m -> [32m81928[m bytes
 public/images/Vigna_angularis.jpg                            |     Bin [31m0[m -> [32m67801[m bytes
 public/images/Vigna_radiata.JPG                              |     Bin [31m0[m -> [32m47989[m bytes
 public/images/Vigna_unguiculata.jpg                          |     Bin [31m0[m -> [32m63832[m bytes
 public/images/Vigna_unguiculata_CB5-2.jpg                    |     Bin [31m0[m -> [32m63832[m bytes
 public/images/Vigna_unguiculata_Sanzi.jpg                    |     Bin [31m0[m -> [32m63832[m bytes
 public/images/Vigna_unguiculata_Suvita2.jpg                  |     Bin [31m0[m -> [32m63832[m bytes
 public/images/Vigna_unguiculata_TZ30.jpg                     |     Bin [31m0[m -> [32m63832[m bytes
 public/images/Vigna_unguiculata_UCR779.jpg                   |     Bin [31m0[m -> [32m63832[m bytes
 public/images/Vigna_unguiculata_ZN016.jpg                    |     Bin [31m0[m -> [32m63832[m bytes
 public/images/Vitis_vinifera.jpg                             |     Bin [31m0[m -> [32m65571[m bytes
 public/images/Volvox_carteri.png                             |     Bin [31m0[m -> [32m160148[m bytes
 public/images/Zea_mays.jpg                                   |     Bin [31m0[m -> [32m68396[m bytes
 public/images/Zea_mays_B84.jpg                               |     Bin [31m0[m -> [32m68396[m bytes
 public/images/Zea_mays_LH145.jpg                             |     Bin [31m0[m -> [32m68396[m bytes
 public/images/Zea_mays_NKH8431.jpg                           |     Bin [31m0[m -> [32m68396[m bytes
 public/images/Zea_mays_PH207.jpg                             |     Bin [31m0[m -> [32m68396[m bytes
 public/images/Zea_mays_PHB47.jpg                             |     Bin [31m0[m -> [32m68396[m bytes
 public/images/Zea_mays_PHJ40.jpg                             |     Bin [31m0[m -> [32m68396[m bytes
 public/images/Zea_mays_RefGen.jpg                            |     Bin [31m0[m -> [32m68396[m bytes
 public/images/Zea_mays_Zm-B73-REFERENCE-NAM-5.0.55.jpg       |     Bin [31m0[m -> [32m68396[m bytes
 public/images/Zostera_marina.JPG                             |     Bin [31m0[m -> [32m111912[m bytes
 public/images/ananassa_x_ananassa.jpg                        |     Bin [31m0[m -> [32m41325[m bytes
 public/images/default.png                                    |     Bin [31m0[m -> [32m1356[m bytes
 public/images/default1.jpg                                   |     Bin [31m0[m -> [32m125583[m bytes
 public/images/default_2.jpg                                  |     Bin [31m0[m -> [32m32572[m bytes
 "public/images_2/\352\265\254\354\241\260.png"               |     Bin [31m0[m -> [32m200776[m bytes
 "public/images_2/\353\241\234\352\263\240.png"               |     Bin [31m0[m -> [32m6222[m bytes
 public/vite.svg                                              |       1 [32m+[m
 sql/gata_tfs_create_table.sql                                |       8 [32m+[m
 src/App.css                                                  |     115 [32m+[m
 src/App.jsx                                                  |      54 [32m+[m
 src/assets/react.svg                                         |       1 [32m+[m
 src/components/ASform.jsx                                    |     109 [32m+[m
 src/components/BasicInfo.jsx                                 |      78 [32m+[m
 src/components/Charts.jsx                                    |      55 [32m+[m
 src/components/DomainViewer.jsx                              |     111 [32m+[m
 src/components/DownloadButton.jsx                            |      19 [32m+[m
 src/components/DownloadPanel.jsx                             |      22 [32m+[m
 src/components/FunClass.jsx                                  |      51 [32m+[m
 src/components/GATATFTable.jsx                               |     104 [32m+[m
 src/components/GATAType.jsx                                  |      23 [32m+[m
 src/components/GeneStructureViewer.jsx                       |     133 [32m+[m
 src/components/GenomeCategoricalStatsFig.jsx                 |     118 [32m+[m
 src/components/GenomeClassDistributionFig.jsx                |      79 [32m+[m
 src/components/GenomeClassStatsFig.jsx                       |      67 [32m+[m
 src/components/GenomeComparisonFig.jsx                       |     140 [32m+[m
 src/components/GenomeGroup.jsx                               |      65 [32m+[m
 src/components/GenomeSelector.jsx                            |      53 [32m+[m
 src/components/MotifViewer.jsx                               |      12 [32m+[m
 src/components/ReferenceList.jsx                             |      13 [32m+[m
 src/components/SearchSpeciesPanel.jsx                        |       7 [32m+[m
 src/components/SelectedGenomeFig.jsx                         |      53 [32m+[m
 src/components/SelectedGenomeTable.jsx                       |      89 [32m+[m
 src/components/SequenceViewer.jsx                            |      20 [32m+[m
 src/components/SigDomain.jsx                                 |      39 [32m+[m
 src/components/SpeciesGrid.jsx                               |      23 [32m+[m
 src/components/StatisticsFig.jsx                             |     246 [32m+[m
 src/components/Structure3DViewer.jsx                         |      12 [32m+[m
 src/components/SubLoc.jsx                                    |      23 [32m+[m
 src/components/TaxonomicTree.jsx                             |      20 [32m+[m
 src/components/ui/card.jsx                                   |      13 [32m+[m
 src/components/ui/tabs.jsx                                   |      34 [32m+[m
 src/data/ASform_260101.json                                  |   55878 [32m+++++++[m
 src/data/ASform_260101.xlsx                                  |     Bin [31m0[m -> [32m216873[m bytes
 src/data/BioFunGATA_251227.json                              |     178 [32m+[m
 src/data/BioFunGATA_251227.xlsx                              |     Bin [31m0[m -> [32m14856[m bytes
 src/data/CuratedGATA_251227.json                             |    7002 [32m+[m
 src/data/CuratedGATA_251227.xlsx                             |     Bin [31m0[m -> [32m157732[m bytes
 src/data/GATAdata_260101.json                                |  586700 [32m+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++[m
 src/data/GATAdata_260101.xlsx                                |     Bin [31m0[m -> [32m4146813[m bytes
 src/data/GWStudy_251227.json                                 |     587 [32m+[m
 src/data/GWStudy_251227.xlsx                                 |     Bin [31m0[m -> [32m22747[m bytes
 src/data/GeneStructure_260101.json                           | 1158258 [32m+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++[m
 src/data/GeneStructure_260101.xlsx                           |     Bin [31m0[m -> [32m7739471[m bytes
 src/data/Genome_260101.json                                  |    3742 [32m+[m
 src/data/Genome_260101.xlsx                                  |     Bin [31m0[m -> [32m53980[m bytes
 src/data/TotalGenomeStatistics_260101.json                   |     145 [32m+[m
 src/data/TotalGenomeStatistics_260101.xlsx                   |     Bin [31m0[m -> [32m9831[m bytes
 src/data/old/GATAdata_251227.json                            |  424982 [32m+++++++++++++++++++++++++++++++++++++++++++++++++[m
 src/data/old/GATAdata_251227.xlsx                            |     Bin [31m0[m -> [32m3274637[m bytes
 src/data/old/MainPage_v0.10.json                             |    4318 [32m+[m
 src/data/old/MainPage_v0.10.xlsx                             |     Bin [31m0[m -> [32m48599[m bytes
 src/data/old/TableS1.json                                    |   42682 [32m+++++[m
 src/data/old/TableS1_v2.json                                 |    4006 [32m+[m
 src/data/old/TableS1_v2.xlsx                                 |     Bin [31m0[m -> [32m33409[m bytes
 src/data/old/Table_S2_250713.json                            |  446526 [32m+++++++++++++++++++++++++++++++++++++++++++++++++++[m
 src/index.css                                                |      95 [32m+[m
 src/layouts/FullWidthLayout.jsx                              |       7 [32m+[m
 src/main.jsx                                                 |      10 [32m+[m
 src/pages/BiologicalFunctionBrowser.jsx                      |     112 [32m+[m
 src/pages/Contact.jsx                                        |      46 [32m+[m
 src/pages/Footer.jsx                                         |      13 [32m+[m
 src/pages/GATAComparison.jsx                                 |     204 [32m+[m
 src/pages/GenomeList.jsx                                     |     333 [32m+[m
 src/pages/GenomeWideBrowser.jsx                              |     100 [32m+[m
 src/pages/Intro.jsx                                          |      86 [32m+[m
 src/pages/KnownGATAPage.jsx                                  |      82 [32m+[m
 src/pages/MainPage.jsx                                       |     204 [32m+[m
 src/pages/PlantGATAPage.jsx                                  |      67 [32m+[m
 src/pages/SpeciesPage.jsx                                    |     180 [32m+[m
 src/pages/TFDetailPage.jsx                                   |     105 [32m+[m
 src/pages/WellCuratedBrowser.jsx                             |     141 [32m+[m
 src/pages/header.jsx                                         |     117 [32m+[m
 tailwind.config.js                                           |      11 [32m+[m
 vite.config.js                                               |      12 [32m+[m
 448 files changed, 2744259 insertions(+)
