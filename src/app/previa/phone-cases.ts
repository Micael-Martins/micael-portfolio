import OrbeatCase from './orbeat-case';
import YaddaCase from './yadda-case';
import FlippCase from './flipp-case';
import MoodyCase from './moody-case';
import {projectById} from './catalog';

const flipp = projectById('flipp');
export const phoneCases = {
  yadda: {name:'YADDA',color:'#ff8657',icon:'iphone/yadda/icone.png',tech:'iPadOS · SwiftUI · SwiftData',View:YaddaCase},
  moody: {name:'Moody', color:'#1c1c1e', icon:'moody/icon.webp', tech:'macOS · SwiftUI · SwiftData', View:MoodyCase},
  flipp: {name:flipp.name, color:flipp.color, icon:'iphone/flipp.webp', tech:flipp.tech, View:FlippCase},
  orbeat: {name:'Orbeat', color:'#000000', icon:'iphone/orbeat.webp', tech:'Swift · UIKit · SpriteKit',
    soundtrack:'iphone/orbeat/low-wave.mp3', View:OrbeatCase},
};
export type PhoneCaseId = keyof typeof phoneCases;

export function findPhoneCase(id:string): PhoneCaseId | undefined {
  return Object.hasOwn(phoneCases,id) ? id as PhoneCaseId : undefined;
}
