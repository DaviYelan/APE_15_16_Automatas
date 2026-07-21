package com.practica16.model;

import java.util.List;

public class ComparisonResult {

    private String feature;
    private String corenlp;
    private String spacy;
    private String notes;

    public ComparisonResult() {}

    public ComparisonResult(String feature, String corenlp, String spacy, String notes) {
        this.feature = feature;
        this.corenlp = corenlp;
        this.spacy = spacy;
        this.notes = notes;
    }

    public String getFeature() { return feature; }
    public void setFeature(String feature) { this.feature = feature; }

    public String getCorenlp() { return corenlp; }
    public void setCorenlp(String corenlp) { this.corenlp = corenlp; }

    public String getSpacy() { return spacy; }
    public void setSpacy(String spacy) { this.spacy = spacy; }

    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
}
