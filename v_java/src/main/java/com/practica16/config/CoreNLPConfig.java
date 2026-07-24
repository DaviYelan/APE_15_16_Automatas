package com.practica16.config;

import edu.stanford.nlp.pipeline.StanfordCoreNLP;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;

import java.util.Properties;

@Configuration
public class CoreNLPConfig {

    /**
     * Pipeline completo de análisis lingüístico en español.
     * Ejecuta los seis anotadores requeridos por la práctica y se usa para
     * el análisis morfosintáctico completo (tokens, POS, lemas, árbol y dependencias).
     */
    @Bean
    @Primary
    public StanfordCoreNLP stanfordCoreNLP() {
        Properties props = new Properties();
        props.setProperty("annotators", "tokenize,ssplit,pos,lemma,parse,depparse");
        props.setProperty("tokenize.language", "es");
        props.setProperty("pos.model", "edu/stanford/nlp/models/pos-tagger/spanish-ud.tagger");
        props.setProperty("parse.model", "edu/stanford/nlp/models/lexparser/spanishPCFG.ser.gz");
        props.setProperty("depparse.model", "edu/stanford/nlp/models/parser/nndep/UD_Spanish.gz");
        props.setProperty("depparse.language", "spanish");
        props.setProperty("outputFormat", "text");
        props.setProperty("threads", "4");
        return new StanfordCoreNLP(props);
    }

    /**
     * Pipeline ligero de tokenización.
     * La clasificación de conectores solo necesita las palabras de la oración,
     * por lo que ejecutar el parser sintáctico y de dependencias en cada llamada
     * a /classify sería un desperdicio. Este pipeline usa el mismo tokenizador de
     * español que el completo (mismos tokens), pero omite pos, lemma, parse y depparse.
     */
    @Bean(name = "tokenizerPipeline")
    public StanfordCoreNLP tokenizerPipeline() {
        Properties props = new Properties();
        props.setProperty("annotators", "tokenize,ssplit");
        props.setProperty("tokenize.language", "es");
        return new StanfordCoreNLP(props);
    }
}
