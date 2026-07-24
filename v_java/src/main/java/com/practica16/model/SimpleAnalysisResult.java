package com.practica16.model;

public class SimpleAnalysisResult {

    private String sentence;
    private String subject;
    private String mainVerb;
    private String directObject;

    public SimpleAnalysisResult() {}

    public SimpleAnalysisResult(String sentence, String subject, String mainVerb, String directObject) {
        this.sentence = sentence;
        this.subject = subject;
        this.mainVerb = mainVerb;
        this.directObject = directObject;
    }

    public String getSentence() { return sentence; }
    public void setSentence(String sentence) { this.sentence = sentence; }

    public String getSubject() { return subject; }
    public void setSubject(String subject) { this.subject = subject; }

    public String getMainVerb() { return mainVerb; }
    public void setMainVerb(String mainVerb) { this.mainVerb = mainVerb; }

    public String getDirectObject() { return directObject; }
    public void setDirectObject(String directObject) { this.directObject = directObject; }
}
