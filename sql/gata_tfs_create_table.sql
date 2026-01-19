CREATE TABLE gata_tfs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  species VARCHAR(100) NOT NULL,
  group_name VARCHAR(100) NOT NULL,
  gata_tf_id VARCHAR(100) NOT NULL,
  amino_acid_seq TEXT NOT NULL,
  amino_acid_length INT NOT NULL
);
