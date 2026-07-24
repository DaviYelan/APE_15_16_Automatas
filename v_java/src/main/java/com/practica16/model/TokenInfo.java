package com.practica16.model;

import java.util.List;

public class TokenInfo {

    private String word;
    private String pos;
    private String lemma;
    private int index;

    public TokenInfo() {}

    public TokenInfo(String word, String pos, String lemma, int index) {
        this.word = word;
        this.pos = pos;
        this.lemma = lemma;
        this.index = index;
    }

    public String getWord() { return word; }
    public void setWord(String word) { this.word = word; }

    public String getPos() { return pos; }
    public void setPos(String pos) { this.pos = pos; }

    public String getLemma() { return lemma; }
    public void setLemma(String lemma) { this.lemma = lemma; }

    public int getIndex() { return index; }
    public void setIndex(int index) { this.index = index; }
}
