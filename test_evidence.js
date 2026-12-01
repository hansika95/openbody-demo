'use strict';
const assert=require('node:assert/strict');
const {evidenceDecision}=require('./evidence.js');
const base={consent:true,purpose:'personal',context:'matched',quality:'pass',trend:'decline'};
const cases=[
 [{},'Consistent spectral decline'],
 [{consent:false},'Denied'],
 [{purpose:'employer'},'Denied'],
 [{purpose:'insurer'},'Denied'],
 [{context:'unknown'},'Inconclusive'],
 [{context:'changed'},'Inconclusive'],
 [{quality:'fail'},'Withheld'],
 [{trend:'mixed'},'Inconclusive'],
 [{trend:'stable'},'No clear spectral decline'],
 [{consent:false,quality:'fail',context:'unknown'},'Denied']
];
for(const [change,status] of cases)assert.equal(evidenceDecision({...base,...change}).status,status);
console.log(cases.length+' evidence scenario assertions passed');
