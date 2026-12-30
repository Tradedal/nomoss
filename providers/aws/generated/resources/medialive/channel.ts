// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const AudioSilenceFailoverSettings = Schema.Struct({
  AudioSelectorName: Schema.optionalKey(Schema.String),
  AudioSilenceThresholdMsec: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "AudioSilenceFailoverSettings" });

const VideoBlackFailoverSettings = Schema.Struct({
  BlackDetectThreshold: Schema.optionalKey(Schema.Finite),
  VideoBlackThresholdMsec: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "VideoBlackFailoverSettings" });

const InputLossFailoverSettings = Schema.Struct({
  InputLossThresholdMsec: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "InputLossFailoverSettings" });

const FailoverConditionSettings = Schema.Struct({
  AudioSilenceSettings: Schema.optionalKey(AudioSilenceFailoverSettings),
  VideoBlackSettings: Schema.optionalKey(VideoBlackFailoverSettings),
  InputLossSettings: Schema.optionalKey(InputLossFailoverSettings),
}).annotate({ identifier: "FailoverConditionSettings" });

const FailoverCondition = Schema.Struct({
  FailoverConditionSettings: Schema.optionalKey(FailoverConditionSettings),
}).annotate({ identifier: "FailoverCondition" });

const AutomaticInputFailoverSettings = Schema.Struct({
  ErrorClearTimeMsec: Schema.optionalKey(Schema.Int),
  FailoverConditions: Schema.optionalKey(Schema.Array(FailoverCondition)),
  InputPreference: Schema.optionalKey(Schema.String),
  SecondaryInputId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AutomaticInputFailoverSettings" });

const Hdr10Settings = Schema.Struct({
  MaxCll: Schema.optionalKey(Schema.Int),
  MaxFall: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "Hdr10Settings" });

const VideoSelectorColorSpaceSettings = Schema.Struct({
  Hdr10Settings: Schema.optionalKey(Hdr10Settings),
}).annotate({ identifier: "VideoSelectorColorSpaceSettings" });

const VideoSelectorProgramId = Schema.Struct({
  ProgramId: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "VideoSelectorProgramId" });

const VideoSelectorPid = Schema.Struct({
  Pid: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "VideoSelectorPid" });

const VideoSelectorSettings = Schema.Struct({
  VideoSelectorProgramId: Schema.optionalKey(VideoSelectorProgramId),
  VideoSelectorPid: Schema.optionalKey(VideoSelectorPid),
}).annotate({ identifier: "VideoSelectorSettings" });

const VideoSelector = Schema.Struct({
  ColorSpaceSettings: Schema.optionalKey(VideoSelectorColorSpaceSettings),
  ColorSpaceUsage: Schema.optionalKey(Schema.String),
  SelectorSettings: Schema.optionalKey(VideoSelectorSettings),
  ColorSpace: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "VideoSelector" });

const AudioLanguageSelection = Schema.Struct({
  LanguageCode: Schema.optionalKey(Schema.String),
  LanguageSelectionPolicy: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AudioLanguageSelection" });

const AudioDolbyEDecode = Schema.Struct({
  ProgramSelection: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AudioDolbyEDecode" });

const AudioNormalizationSettings = Schema.Struct({
  PeakCalculation: Schema.optionalKey(Schema.String),
  TargetLkfs: Schema.optionalKey(Schema.Finite),
  Algorithm: Schema.optionalKey(Schema.String),
  AlgorithmControl: Schema.optionalKey(Schema.String),
  PeakLimiterThreshold: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "AudioNormalizationSettings" });

const InputChannelLevel = Schema.Struct({
  InputChannel: Schema.optionalKey(Schema.Int),
  Gain: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "InputChannelLevel" });

const AudioChannelMapping = Schema.Struct({
  InputChannelLevels: Schema.optionalKey(Schema.Array(InputChannelLevel)),
  OutputChannel: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "AudioChannelMapping" });

const RemixSettings = Schema.Struct({
  ChannelsOut: Schema.optionalKey(Schema.Int),
  ChannelsIn: Schema.optionalKey(Schema.Int),
  ChannelMappings: Schema.optionalKey(Schema.Array(AudioChannelMapping)),
}).annotate({ identifier: "RemixSettings" });

const AudioPreMixerSettings = Schema.Struct({
  AudioNormalizationSettings: Schema.optionalKey(AudioNormalizationSettings),
  RemixSettings: Schema.optionalKey(RemixSettings),
  GainDb: Schema.optionalKey(Schema.Finite),
  Channels: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "AudioPreMixerSettings" });

const AudioTrack = Schema.Struct({
  PremixSettings: Schema.optionalKey(AudioPreMixerSettings),
  Track: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "AudioTrack" });

const AudioTrackSelection = Schema.Struct({
  DolbyEDecode: Schema.optionalKey(AudioDolbyEDecode),
  Tracks: Schema.optionalKey(Schema.Array(AudioTrack)),
}).annotate({ identifier: "AudioTrackSelection" });

const AudioPid = Schema.Struct({
  DolbyEDecode: Schema.optionalKey(AudioDolbyEDecode),
  PremixSettings: Schema.optionalKey(AudioPreMixerSettings),
  Pid: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "AudioPid" });

const AudioPidSelection = Schema.Struct({
  Pids: Schema.optionalKey(Schema.Array(AudioPid)),
  Pid: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "AudioPidSelection" });

const AudioHlsRenditionSelection = Schema.Struct({
  GroupId: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AudioHlsRenditionSelection" });

const AudioSelectorSettings = Schema.Struct({
  AudioLanguageSelection: Schema.optionalKey(AudioLanguageSelection),
  AudioTrackSelection: Schema.optionalKey(AudioTrackSelection),
  AudioPidSelection: Schema.optionalKey(AudioPidSelection),
  AudioHlsRenditionSelection: Schema.optionalKey(AudioHlsRenditionSelection),
}).annotate({ identifier: "AudioSelectorSettings" });

const AudioSelector = Schema.Struct({
  SelectorSettings: Schema.optionalKey(AudioSelectorSettings),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AudioSelector" });

const DvbSubSourceSettings = Schema.Struct({
  OcrLanguage: Schema.optionalKey(Schema.String),
  Pid: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "DvbSubSourceSettings" });

const Scte27SourceSettings = Schema.Struct({
  OcrLanguage: Schema.optionalKey(Schema.String),
  Pid: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "Scte27SourceSettings" });

const AribSourceSettings = Schema.Record(Schema.String, Schema.Never).annotate({
  identifier: "AribSourceSettings",
});

const EmbeddedSourceSettings = Schema.Struct({
  Source608ChannelNumber: Schema.optionalKey(Schema.Int),
  Scte20Detection: Schema.optionalKey(Schema.String),
  Source608TrackNumber: Schema.optionalKey(Schema.Int),
  Convert608To708: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "EmbeddedSourceSettings" });

const Scte20SourceSettings = Schema.Struct({
  Source608ChannelNumber: Schema.optionalKey(Schema.Int),
  Convert608To708: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Scte20SourceSettings" });

const CaptionRectangle = Schema.Struct({
  Height: Schema.optionalKey(Schema.Finite),
  TopOffset: Schema.optionalKey(Schema.Finite),
  Width: Schema.optionalKey(Schema.Finite),
  LeftOffset: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "CaptionRectangle" });

const TeletextSourceSettings = Schema.Struct({
  OutputRectangle: Schema.optionalKey(CaptionRectangle),
  PageNumber: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "TeletextSourceSettings" });

const SmartSubtitleSourceSettings = Schema.Struct({
  InferenceFeedOutput: Schema.optionalKey(Schema.String),
  CaptionSynchronizationMode: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SmartSubtitleSourceSettings" });

const AncillarySourceSettings = Schema.Struct({
  SourceAncillaryChannelNumber: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "AncillarySourceSettings" });

const CaptionSelectorSettings = Schema.Struct({
  DvbSubSourceSettings: Schema.optionalKey(DvbSubSourceSettings),
  Scte27SourceSettings: Schema.optionalKey(Scte27SourceSettings),
  AribSourceSettings: Schema.optionalKey(AribSourceSettings),
  EmbeddedSourceSettings: Schema.optionalKey(EmbeddedSourceSettings),
  Scte20SourceSettings: Schema.optionalKey(Scte20SourceSettings),
  TeletextSourceSettings: Schema.optionalKey(TeletextSourceSettings),
  SmartSubtitleSourceSettings: Schema.optionalKey(SmartSubtitleSourceSettings),
  AncillarySourceSettings: Schema.optionalKey(AncillarySourceSettings),
}).annotate({ identifier: "CaptionSelectorSettings" });

const CaptionSelector = Schema.Struct({
  LanguageCode: Schema.optionalKey(Schema.String),
  SelectorSettings: Schema.optionalKey(CaptionSelectorSettings),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CaptionSelector" });

const MulticastInputSettings = Schema.Struct({
  SourceIpAddress: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MulticastInputSettings" });

const HlsInputSettings = Schema.Struct({
  Scte35Source: Schema.optionalKey(Schema.String),
  BufferSegments: Schema.optionalKey(Schema.Int),
  RetryInterval: Schema.optionalKey(Schema.Int),
  Retries: Schema.optionalKey(Schema.Int),
  Bandwidth: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "HlsInputSettings" });

const NetworkInputSettings = Schema.Struct({
  MulticastInputSettings: Schema.optionalKey(MulticastInputSettings),
  ServerValidation: Schema.optionalKey(Schema.String),
  HlsInputSettings: Schema.optionalKey(HlsInputSettings),
}).annotate({ identifier: "NetworkInputSettings" });

const InputSettings = Schema.Struct({
  Scte35Pid: Schema.optionalKey(Schema.Int),
  DeblockFilter: Schema.optionalKey(Schema.String),
  FilterStrength: Schema.optionalKey(Schema.Int),
  InputFilter: Schema.optionalKey(Schema.String),
  SourceEndBehavior: Schema.optionalKey(Schema.String),
  VideoSelector: Schema.optionalKey(VideoSelector),
  Smpte2038DataPreference: Schema.optionalKey(Schema.String),
  AudioSelectors: Schema.optionalKey(Schema.Array(AudioSelector)),
  CaptionSelectors: Schema.optionalKey(Schema.Array(CaptionSelector)),
  DenoiseFilter: Schema.optionalKey(Schema.String),
  NetworkInputSettings: Schema.optionalKey(NetworkInputSettings),
}).annotate({ identifier: "InputSettings" });

const InputAttachment = Schema.Struct({
  InputAttachmentName: Schema.optionalKey(Schema.String),
  InputId: Schema.optionalKey(Schema.String),
  LogicalInterfaceNames: Schema.optionalKey(Schema.Array(Schema.String)),
  AutomaticInputFailoverSettings: Schema.optionalKey(
    AutomaticInputFailoverSettings,
  ),
  InputSettings: Schema.optionalKey(InputSettings),
}).annotate({ identifier: "InputAttachment" });

const ResourceInputItems = Schema.Array(InputAttachment);

const InputSpecification = Schema.Struct({
  Codec: Schema.optionalKey(Schema.String),
  MaximumBitrate: Schema.optionalKey(Schema.String),
  Resolution: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "InputSpecification" });

const ResourceInputItems_1 = Schema.Array(Schema.String);

const SrtOutputDestinationSettings = Schema.Struct({
  ConnectionMode: Schema.optionalKey(Schema.String),
  ListenerPort: Schema.optionalKey(Schema.Int),
  StreamId: Schema.optionalKey(Schema.String),
  EncryptionPassphraseSecretArn: Schema.optionalKey(Schema.String),
  Url: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SrtOutputDestinationSettings" });

const MultiplexProgramChannelDestinationSettings = Schema.Struct({
  ProgramName: Schema.optionalKey(Schema.String),
  MultiplexId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MultiplexProgramChannelDestinationSettings" });

const MediaConnectRouterOutputDestinationSettings = Schema.Struct({
  SecretArn: Schema.optionalKey(Schema.String),
  EncryptionType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MediaConnectRouterOutputDestinationSettings" });

const OutputDestinationSettings = Schema.Struct({
  StreamName: Schema.optionalKey(Schema.String),
  PasswordParam: Schema.optionalKey(Schema.String),
  Username: Schema.optionalKey(Schema.String),
  Url: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "OutputDestinationSettings" });

const MediaPackageOutputDestinationSettings = Schema.Struct({
  ChannelName: Schema.optionalKey(Schema.String),
  ChannelId: Schema.optionalKey(Schema.String),
  ChannelGroup: Schema.optionalKey(Schema.String),
  ChannelEndpointId: Schema.optionalKey(Schema.String),
  MediaPackageRegionName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MediaPackageOutputDestinationSettings" });

const OutputDestination = Schema.Struct({
  SrtSettings: Schema.optionalKey(Schema.Array(SrtOutputDestinationSettings)),
  LogicalInterfaceNames: Schema.optionalKey(Schema.Array(Schema.String)),
  MultiplexSettings: Schema.optionalKey(
    MultiplexProgramChannelDestinationSettings,
  ),
  MediaConnectRouterSettings: Schema.optionalKey(
    Schema.Array(MediaConnectRouterOutputDestinationSettings),
  ),
  Id: Schema.optionalKey(Schema.String),
  Settings: Schema.optionalKey(Schema.Array(OutputDestinationSettings)),
  MediaPackageSettings: Schema.optionalKey(
    Schema.Array(MediaPackageOutputDestinationSettings),
  ),
}).annotate({ identifier: "OutputDestination" });

const ResourceInputItems_2 = Schema.Array(OutputDestination);

const VpcOutputSettings = Schema.Struct({
  SecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
  SubnetIds: Schema.optionalKey(Schema.Array(Schema.String)),
  PublicAddressAllocationIds: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "VpcOutputSettings" });

const ChannelEngineVersionRequest = Schema.Struct({
  Version: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ChannelEngineVersionRequest" });

const MaintenanceCreateSettings = Schema.Struct({
  MaintenanceDay: Schema.optionalKey(Schema.String),
  MaintenanceStartTime: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MaintenanceCreateSettings" });

const Eac3Settings = Schema.Struct({
  CodingMode: Schema.optionalKey(Schema.String),
  SurroundMode: Schema.optionalKey(Schema.String),
  PassthroughControl: Schema.optionalKey(Schema.String),
  Dialnorm: Schema.optionalKey(Schema.Int),
  LoRoSurroundMixLevel: Schema.optionalKey(Schema.Finite),
  PhaseControl: Schema.optionalKey(Schema.String),
  LtRtCenterMixLevel: Schema.optionalKey(Schema.Finite),
  LfeFilter: Schema.optionalKey(Schema.String),
  LfeControl: Schema.optionalKey(Schema.String),
  Bitrate: Schema.optionalKey(Schema.Finite),
  DrcLine: Schema.optionalKey(Schema.String),
  DcFilter: Schema.optionalKey(Schema.String),
  MetadataControl: Schema.optionalKey(Schema.String),
  LtRtSurroundMixLevel: Schema.optionalKey(Schema.Finite),
  LoRoCenterMixLevel: Schema.optionalKey(Schema.Finite),
  DrcRf: Schema.optionalKey(Schema.String),
  AttenuationControl: Schema.optionalKey(Schema.String),
  BitstreamMode: Schema.optionalKey(Schema.String),
  SurroundExMode: Schema.optionalKey(Schema.String),
  StereoDownmix: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Eac3Settings" });

const Ac3Settings = Schema.Struct({
  CodingMode: Schema.optionalKey(Schema.String),
  DrcProfile: Schema.optionalKey(Schema.String),
  MetadataControl: Schema.optionalKey(Schema.String),
  Dialnorm: Schema.optionalKey(Schema.Int),
  LfeFilter: Schema.optionalKey(Schema.String),
  BitstreamMode: Schema.optionalKey(Schema.String),
  AttenuationControl: Schema.optionalKey(Schema.String),
  Bitrate: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "Ac3Settings" });

const Mp2Settings = Schema.Struct({
  CodingMode: Schema.optionalKey(Schema.String),
  SampleRate: Schema.optionalKey(Schema.Finite),
  Bitrate: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "Mp2Settings" });

const Eac3AtmosSettings = Schema.Struct({
  CodingMode: Schema.optionalKey(Schema.String),
  Dialnorm: Schema.optionalKey(Schema.Int),
  SurroundTrim: Schema.optionalKey(Schema.Finite),
  DrcRf: Schema.optionalKey(Schema.String),
  Bitrate: Schema.optionalKey(Schema.Finite),
  DrcLine: Schema.optionalKey(Schema.String),
  HeightTrim: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "Eac3AtmosSettings" });

const PassThroughSettings = Schema.Record(Schema.String, Schema.Never).annotate(
  { identifier: "PassThroughSettings" },
);

const WavSettings = Schema.Struct({
  CodingMode: Schema.optionalKey(Schema.String),
  SampleRate: Schema.optionalKey(Schema.Finite),
  BitDepth: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "WavSettings" });

const AacSettings = Schema.Struct({
  CodingMode: Schema.optionalKey(Schema.String),
  RateControlMode: Schema.optionalKey(Schema.String),
  SampleRate: Schema.optionalKey(Schema.Finite),
  InputType: Schema.optionalKey(Schema.String),
  VbrQuality: Schema.optionalKey(Schema.String),
  RawFormat: Schema.optionalKey(Schema.String),
  Spec: Schema.optionalKey(Schema.String),
  Bitrate: Schema.optionalKey(Schema.Finite),
  Profile: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AacSettings" });

const AudioCodecSettings = Schema.Struct({
  Eac3Settings: Schema.optionalKey(Eac3Settings),
  Ac3Settings: Schema.optionalKey(Ac3Settings),
  Mp2Settings: Schema.optionalKey(Mp2Settings),
  Eac3AtmosSettings: Schema.optionalKey(Eac3AtmosSettings),
  PassThroughSettings: Schema.optionalKey(PassThroughSettings),
  WavSettings: Schema.optionalKey(WavSettings),
  AacSettings: Schema.optionalKey(AacSettings),
}).annotate({ identifier: "AudioCodecSettings" });

const NielsenNaesIiNw = Schema.Struct({
  Timezone: Schema.optionalKey(Schema.String),
  CheckDigitString: Schema.optionalKey(Schema.String),
  Sid: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "NielsenNaesIiNw" });

const NielsenCBET = Schema.Struct({
  CbetStepaside: Schema.optionalKey(Schema.String),
  CbetCheckDigitString: Schema.optionalKey(Schema.String),
  Csid: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "NielsenCBET" });

const NielsenWatermarksSettings = Schema.Struct({
  NielsenNaesIiNwSettings: Schema.optionalKey(NielsenNaesIiNw),
  NielsenDistributionType: Schema.optionalKey(Schema.String),
  NielsenCbetSettings: Schema.optionalKey(NielsenCBET),
}).annotate({ identifier: "NielsenWatermarksSettings" });

const AudioWatermarkSettings = Schema.Struct({
  NielsenWatermarksSettings: Schema.optionalKey(NielsenWatermarksSettings),
}).annotate({ identifier: "AudioWatermarkSettings" });

const AudioDescription = Schema.Struct({
  AudioDashRoles: Schema.optionalKey(Schema.Array(Schema.String)),
  LanguageCodeControl: Schema.optionalKey(Schema.String),
  CodecSettings: Schema.optionalKey(AudioCodecSettings),
  Name: Schema.optionalKey(Schema.String),
  AudioWatermarkingSettings: Schema.optionalKey(AudioWatermarkSettings),
  AudioNormalizationSettings: Schema.optionalKey(AudioNormalizationSettings),
  LanguageCode: Schema.optionalKey(Schema.String),
  RemixSettings: Schema.optionalKey(RemixSettings),
  AudioSelectorName: Schema.optionalKey(Schema.String),
  StreamName: Schema.optionalKey(Schema.String),
  DvbDashAccessibility: Schema.optionalKey(Schema.String),
  AudioType: Schema.optionalKey(Schema.String),
  AudioTypeControl: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AudioDescription" });

const TimecodeBurninSettings = Schema.Struct({
  Prefix: Schema.optionalKey(Schema.String),
  FontSize: Schema.optionalKey(Schema.String),
  Position: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "TimecodeBurninSettings" });

const FrameCaptureSettings = Schema.Struct({
  TimecodeBurninSettings: Schema.optionalKey(TimecodeBurninSettings),
  CaptureIntervalUnits: Schema.optionalKey(Schema.String),
  CaptureInterval: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "FrameCaptureSettings" });

const TemporalFilterSettings = Schema.Struct({
  PostFilterSharpening: Schema.optionalKey(Schema.String),
  Strength: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "TemporalFilterSettings" });

const BandwidthReductionFilterSettings = Schema.Struct({
  PostFilterSharpening: Schema.optionalKey(Schema.String),
  Strength: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "BandwidthReductionFilterSettings" });

const H264FilterSettings = Schema.Struct({
  TemporalFilterSettings: Schema.optionalKey(TemporalFilterSettings),
  BandwidthReductionFilterSettings: Schema.optionalKey(
    BandwidthReductionFilterSettings,
  ),
}).annotate({ identifier: "H264FilterSettings" });

const Rec601Settings = Schema.Record(Schema.String, Schema.Never).annotate({
  identifier: "Rec601Settings",
});

const Rec709Settings = Schema.Record(Schema.String, Schema.Never).annotate({
  identifier: "Rec709Settings",
});

const ColorSpacePassthroughSettings = Schema.Record(
  Schema.String,
  Schema.Never,
).annotate({ identifier: "ColorSpacePassthroughSettings" });

const H264ColorSpaceSettings = Schema.Struct({
  Rec601Settings: Schema.optionalKey(Rec601Settings),
  Rec709Settings: Schema.optionalKey(Rec709Settings),
  ColorSpacePassthroughSettings: Schema.optionalKey(
    ColorSpacePassthroughSettings,
  ),
}).annotate({ identifier: "H264ColorSpaceSettings" });

const H264Settings = Schema.Struct({
  TimecodeBurninSettings: Schema.optionalKey(TimecodeBurninSettings),
  NumRefFrames: Schema.optionalKey(Schema.Int),
  TemporalAq: Schema.optionalKey(Schema.String),
  Slices: Schema.optionalKey(Schema.Int),
  FramerateControl: Schema.optionalKey(Schema.String),
  QvbrQualityLevel: Schema.optionalKey(Schema.Int),
  FramerateNumerator: Schema.optionalKey(Schema.Int),
  ParControl: Schema.optionalKey(Schema.String),
  GopClosedCadence: Schema.optionalKey(Schema.Int),
  FlickerAq: Schema.optionalKey(Schema.String),
  Profile: Schema.optionalKey(Schema.String),
  QualityLevel: Schema.optionalKey(Schema.String),
  MinBitrate: Schema.optionalKey(Schema.Int),
  MinIInterval: Schema.optionalKey(Schema.Int),
  SceneChangeDetect: Schema.optionalKey(Schema.String),
  ForceFieldPictures: Schema.optionalKey(Schema.String),
  FramerateDenominator: Schema.optionalKey(Schema.Int),
  Softness: Schema.optionalKey(Schema.Int),
  GopSize: Schema.optionalKey(Schema.Finite),
  AdaptiveQuantization: Schema.optionalKey(Schema.String),
  FilterSettings: Schema.optionalKey(H264FilterSettings),
  MinQp: Schema.optionalKey(Schema.Int),
  ColorSpaceSettings: Schema.optionalKey(H264ColorSpaceSettings),
  EntropyEncoding: Schema.optionalKey(Schema.String),
  SpatialAq: Schema.optionalKey(Schema.String),
  ParDenominator: Schema.optionalKey(Schema.Int),
  FixedAfd: Schema.optionalKey(Schema.String),
  GopSizeUnits: Schema.optionalKey(Schema.String),
  AfdSignaling: Schema.optionalKey(Schema.String),
  Bitrate: Schema.optionalKey(Schema.Int),
  ParNumerator: Schema.optionalKey(Schema.Int),
  RateControlMode: Schema.optionalKey(Schema.String),
  ScanType: Schema.optionalKey(Schema.String),
  BufSize: Schema.optionalKey(Schema.Int),
  TimecodeInsertion: Schema.optionalKey(Schema.String),
  ColorMetadata: Schema.optionalKey(Schema.String),
  BufFillPct: Schema.optionalKey(Schema.Int),
  GopBReference: Schema.optionalKey(Schema.String),
  LookAheadRateControl: Schema.optionalKey(Schema.String),
  Level: Schema.optionalKey(Schema.String),
  MaxBitrate: Schema.optionalKey(Schema.Int),
  Syntax: Schema.optionalKey(Schema.String),
  SubgopLength: Schema.optionalKey(Schema.String),
  GopNumBFrames: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "H264Settings" });

const Mpeg2FilterSettings = Schema.Struct({
  TemporalFilterSettings: Schema.optionalKey(TemporalFilterSettings),
}).annotate({ identifier: "Mpeg2FilterSettings" });

const Mpeg2Settings = Schema.Struct({
  TimecodeBurninSettings: Schema.optionalKey(TimecodeBurninSettings),
  ColorSpace: Schema.optionalKey(Schema.String),
  FixedAfd: Schema.optionalKey(Schema.String),
  GopSizeUnits: Schema.optionalKey(Schema.String),
  FramerateNumerator: Schema.optionalKey(Schema.Int),
  GopClosedCadence: Schema.optionalKey(Schema.Int),
  AfdSignaling: Schema.optionalKey(Schema.String),
  DisplayAspectRatio: Schema.optionalKey(Schema.String),
  ScanType: Schema.optionalKey(Schema.String),
  TimecodeInsertion: Schema.optionalKey(Schema.String),
  ColorMetadata: Schema.optionalKey(Schema.String),
  FramerateDenominator: Schema.optionalKey(Schema.Int),
  GopSize: Schema.optionalKey(Schema.Finite),
  AdaptiveQuantization: Schema.optionalKey(Schema.String),
  SubgopLength: Schema.optionalKey(Schema.String),
  FilterSettings: Schema.optionalKey(Mpeg2FilterSettings),
  GopNumBFrames: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "Mpeg2Settings" });

const H265FilterSettings = Schema.Struct({
  TemporalFilterSettings: Schema.optionalKey(TemporalFilterSettings),
  BandwidthReductionFilterSettings: Schema.optionalKey(
    BandwidthReductionFilterSettings,
  ),
}).annotate({ identifier: "H265FilterSettings" });

const DolbyVision81Settings = Schema.Record(
  Schema.String,
  Schema.Never,
).annotate({ identifier: "DolbyVision81Settings" });

const Hlg2020Settings = Schema.Record(Schema.String, Schema.Never).annotate({
  identifier: "Hlg2020Settings",
});

const H265ColorSpaceSettings = Schema.Struct({
  Rec601Settings: Schema.optionalKey(Rec601Settings),
  Rec709Settings: Schema.optionalKey(Rec709Settings),
  ColorSpacePassthroughSettings: Schema.optionalKey(
    ColorSpacePassthroughSettings,
  ),
  DolbyVision81Settings: Schema.optionalKey(DolbyVision81Settings),
  Hdr10Settings: Schema.optionalKey(Hdr10Settings),
  Hlg2020Settings: Schema.optionalKey(Hlg2020Settings),
}).annotate({ identifier: "H265ColorSpaceSettings" });

const H265Settings = Schema.Struct({
  MvOverPictureBoundaries: Schema.optionalKey(Schema.String),
  TimecodeBurninSettings: Schema.optionalKey(TimecodeBurninSettings),
  Slices: Schema.optionalKey(Schema.Int),
  QvbrQualityLevel: Schema.optionalKey(Schema.Int),
  TileHeight: Schema.optionalKey(Schema.Int),
  FramerateNumerator: Schema.optionalKey(Schema.Int),
  GopClosedCadence: Schema.optionalKey(Schema.Int),
  FlickerAq: Schema.optionalKey(Schema.String),
  Profile: Schema.optionalKey(Schema.String),
  MvTemporalPredictor: Schema.optionalKey(Schema.String),
  MinBitrate: Schema.optionalKey(Schema.Int),
  MinIInterval: Schema.optionalKey(Schema.Int),
  SceneChangeDetect: Schema.optionalKey(Schema.String),
  FramerateDenominator: Schema.optionalKey(Schema.Int),
  GopSize: Schema.optionalKey(Schema.Finite),
  AdaptiveQuantization: Schema.optionalKey(Schema.String),
  TileWidth: Schema.optionalKey(Schema.Int),
  FilterSettings: Schema.optionalKey(H265FilterSettings),
  MinQp: Schema.optionalKey(Schema.Int),
  AlternativeTransferFunction: Schema.optionalKey(Schema.String),
  ColorSpaceSettings: Schema.optionalKey(H265ColorSpaceSettings),
  Tier: Schema.optionalKey(Schema.String),
  ParDenominator: Schema.optionalKey(Schema.Int),
  FixedAfd: Schema.optionalKey(Schema.String),
  GopSizeUnits: Schema.optionalKey(Schema.String),
  TilePadding: Schema.optionalKey(Schema.String),
  AfdSignaling: Schema.optionalKey(Schema.String),
  Bitrate: Schema.optionalKey(Schema.Int),
  ParNumerator: Schema.optionalKey(Schema.Int),
  RateControlMode: Schema.optionalKey(Schema.String),
  ScanType: Schema.optionalKey(Schema.String),
  BufSize: Schema.optionalKey(Schema.Int),
  TimecodeInsertion: Schema.optionalKey(Schema.String),
  Deblocking: Schema.optionalKey(Schema.String),
  ColorMetadata: Schema.optionalKey(Schema.String),
  LookAheadRateControl: Schema.optionalKey(Schema.String),
  GopBReference: Schema.optionalKey(Schema.String),
  Level: Schema.optionalKey(Schema.String),
  MaxBitrate: Schema.optionalKey(Schema.Int),
  TreeblockSize: Schema.optionalKey(Schema.String),
  SubgopLength: Schema.optionalKey(Schema.String),
  GopNumBFrames: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "H265Settings" });

const Av1ColorSpaceSettings = Schema.Struct({
  Rec601Settings: Schema.optionalKey(Rec601Settings),
  Rec709Settings: Schema.optionalKey(Rec709Settings),
  ColorSpacePassthroughSettings: Schema.optionalKey(
    ColorSpacePassthroughSettings,
  ),
  Hdr10Settings: Schema.optionalKey(Hdr10Settings),
  Hlg2020Settings: Schema.optionalKey(Hlg2020Settings),
}).annotate({ identifier: "Av1ColorSpaceSettings" });

const Av1Settings = Schema.Struct({
  TimecodeBurninSettings: Schema.optionalKey(TimecodeBurninSettings),
  TemporalAq: Schema.optionalKey(Schema.String),
  QvbrQualityLevel: Schema.optionalKey(Schema.Int),
  FramerateNumerator: Schema.optionalKey(Schema.Int),
  BitDepth: Schema.optionalKey(Schema.String),
  MinBitrate: Schema.optionalKey(Schema.Int),
  MinIInterval: Schema.optionalKey(Schema.Int),
  SceneChangeDetect: Schema.optionalKey(Schema.String),
  FramerateDenominator: Schema.optionalKey(Schema.Int),
  GopSize: Schema.optionalKey(Schema.Finite),
  ColorSpaceSettings: Schema.optionalKey(Av1ColorSpaceSettings),
  SpatialAq: Schema.optionalKey(Schema.String),
  ParDenominator: Schema.optionalKey(Schema.Int),
  FixedAfd: Schema.optionalKey(Schema.String),
  GopSizeUnits: Schema.optionalKey(Schema.String),
  AfdSignaling: Schema.optionalKey(Schema.String),
  Bitrate: Schema.optionalKey(Schema.Int),
  ParNumerator: Schema.optionalKey(Schema.Int),
  RateControlMode: Schema.optionalKey(Schema.String),
  BufSize: Schema.optionalKey(Schema.Int),
  TimecodeInsertion: Schema.optionalKey(Schema.String),
  LookAheadRateControl: Schema.optionalKey(Schema.String),
  Level: Schema.optionalKey(Schema.String),
  MaxBitrate: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "Av1Settings" });

const VideoCodecSettings = Schema.Struct({
  FrameCaptureSettings: Schema.optionalKey(FrameCaptureSettings),
  H264Settings: Schema.optionalKey(H264Settings),
  Mpeg2Settings: Schema.optionalKey(Mpeg2Settings),
  H265Settings: Schema.optionalKey(H265Settings),
  Av1Settings: Schema.optionalKey(Av1Settings),
}).annotate({ identifier: "VideoCodecSettings" });

const VideoDescription = Schema.Struct({
  ScalingBehavior: Schema.optionalKey(Schema.String),
  RespondToAfd: Schema.optionalKey(Schema.String),
  Height: Schema.optionalKey(Schema.Int),
  Sharpness: Schema.optionalKey(Schema.Int),
  Width: Schema.optionalKey(Schema.Int),
  CodecSettings: Schema.optionalKey(VideoCodecSettings),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "VideoDescription" });

const DisabledLockingSettings = Schema.Struct({
  CustomEpoch: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DisabledLockingSettings" });

const EpochLockingSettings = Schema.Struct({
  JamSyncTime: Schema.optionalKey(Schema.String),
  CustomEpoch: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "EpochLockingSettings" });

const PipelineLockingSettings = Schema.Struct({
  PipelineLockingMethod: Schema.optionalKey(Schema.String),
  CustomEpoch: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PipelineLockingSettings" });

const OutputLockingSettings = Schema.Struct({
  DisabledLockingSettings: Schema.optionalKey(DisabledLockingSettings),
  EpochLockingSettings: Schema.optionalKey(EpochLockingSettings),
  PipelineLockingSettings: Schema.optionalKey(PipelineLockingSettings),
}).annotate({ identifier: "OutputLockingSettings" });

const InputLocation = Schema.Struct({
  PasswordParam: Schema.optionalKey(Schema.String),
  Username: Schema.optionalKey(Schema.String),
  Uri: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "InputLocation" });

const InputLossBehavior = Schema.Struct({
  InputLossImageType: Schema.optionalKey(Schema.String),
  InputLossImageSlate: Schema.optionalKey(InputLocation),
  InputLossImageColor: Schema.optionalKey(Schema.String),
  RepeatFrameMsec: Schema.optionalKey(Schema.Int),
  BlackFrameMsec: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "InputLossBehavior" });

const GlobalConfiguration = Schema.Struct({
  InputEndAction: Schema.optionalKey(Schema.String),
  OutputLockingSettings: Schema.optionalKey(OutputLockingSettings),
  OutputTimingSource: Schema.optionalKey(Schema.String),
  OutputLockingMode: Schema.optionalKey(Schema.String),
  SupportLowFramerateInputs: Schema.optionalKey(Schema.String),
  InitialAudioGain: Schema.optionalKey(Schema.Int),
  InputLossBehavior: Schema.optionalKey(InputLossBehavior),
}).annotate({ identifier: "GlobalConfiguration" });

const HtmlMotionGraphicsSettings = Schema.Record(
  Schema.String,
  Schema.Never,
).annotate({ identifier: "HtmlMotionGraphicsSettings" });

const MotionGraphicsSettings = Schema.Struct({
  HtmlMotionGraphicsSettings: Schema.optionalKey(HtmlMotionGraphicsSettings),
}).annotate({ identifier: "MotionGraphicsSettings" });

const MotionGraphicsConfiguration = Schema.Struct({
  MotionGraphicsSettings: Schema.optionalKey(MotionGraphicsSettings),
  MotionGraphicsInsertion: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MotionGraphicsConfiguration" });

const ThumbnailConfiguration = Schema.Struct({
  State: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ThumbnailConfiguration" });

const FeatureActivations = Schema.Struct({
  OutputStaticImageOverlayScheduleActions: Schema.optionalKey(Schema.String),
  InputPrepareScheduleActions: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "FeatureActivations" });

const AribDestinationSettings = Schema.Record(
  Schema.String,
  Schema.Never,
).annotate({ identifier: "AribDestinationSettings" });

const EbuTtDDestinationSettings = Schema.Struct({
  FontFamily: Schema.optionalKey(Schema.String),
  DefaultFontSize: Schema.optionalKey(Schema.Int),
  DefaultLineHeight: Schema.optionalKey(Schema.Int),
  FillLineGap: Schema.optionalKey(Schema.String),
  StyleControl: Schema.optionalKey(Schema.String),
  CopyrightHolder: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "EbuTtDDestinationSettings" });

const SmpteTtDestinationSettings = Schema.Record(
  Schema.String,
  Schema.Never,
).annotate({ identifier: "SmpteTtDestinationSettings" });

const EmbeddedPlusScte20DestinationSettings = Schema.Record(
  Schema.String,
  Schema.Never,
).annotate({ identifier: "EmbeddedPlusScte20DestinationSettings" });

const TtmlDestinationSettings = Schema.Struct({
  StyleControl: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "TtmlDestinationSettings" });

const Scte20PlusEmbeddedDestinationSettings = Schema.Record(
  Schema.String,
  Schema.Never,
).annotate({ identifier: "Scte20PlusEmbeddedDestinationSettings" });

const DvbSubDestinationSettings = Schema.Struct({
  BackgroundOpacity: Schema.optionalKey(Schema.Int),
  FontResolution: Schema.optionalKey(Schema.Int),
  OutlineColor: Schema.optionalKey(Schema.String),
  FontColor: Schema.optionalKey(Schema.String),
  ShadowColor: Schema.optionalKey(Schema.String),
  ShadowOpacity: Schema.optionalKey(Schema.Int),
  Font: Schema.optionalKey(InputLocation),
  ShadowYOffset: Schema.optionalKey(Schema.Int),
  Alignment: Schema.optionalKey(Schema.String),
  XPosition: Schema.optionalKey(Schema.Int),
  FontSize: Schema.optionalKey(Schema.String),
  YPosition: Schema.optionalKey(Schema.Int),
  OutlineSize: Schema.optionalKey(Schema.Int),
  TeletextGridControl: Schema.optionalKey(Schema.String),
  SubtitleRows: Schema.optionalKey(Schema.String),
  FontOpacity: Schema.optionalKey(Schema.Int),
  ShadowXOffset: Schema.optionalKey(Schema.Int),
  BackgroundColor: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DvbSubDestinationSettings" });

const TeletextDestinationSettings = Schema.Record(
  Schema.String,
  Schema.Never,
).annotate({ identifier: "TeletextDestinationSettings" });

const BurnInDestinationSettings = Schema.Struct({
  BackgroundOpacity: Schema.optionalKey(Schema.Int),
  FontResolution: Schema.optionalKey(Schema.Int),
  OutlineColor: Schema.optionalKey(Schema.String),
  FontColor: Schema.optionalKey(Schema.String),
  ShadowColor: Schema.optionalKey(Schema.String),
  ShadowOpacity: Schema.optionalKey(Schema.Int),
  Font: Schema.optionalKey(InputLocation),
  ShadowYOffset: Schema.optionalKey(Schema.Int),
  Alignment: Schema.optionalKey(Schema.String),
  XPosition: Schema.optionalKey(Schema.Int),
  FontSize: Schema.optionalKey(Schema.String),
  YPosition: Schema.optionalKey(Schema.Int),
  OutlineSize: Schema.optionalKey(Schema.Int),
  TeletextGridControl: Schema.optionalKey(Schema.String),
  SubtitleRows: Schema.optionalKey(Schema.String),
  FontOpacity: Schema.optionalKey(Schema.Int),
  ShadowXOffset: Schema.optionalKey(Schema.Int),
  BackgroundColor: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "BurnInDestinationSettings" });

const WebvttDestinationSettings = Schema.Struct({
  StyleControl: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "WebvttDestinationSettings" });

const EmbeddedDestinationSettings = Schema.Record(
  Schema.String,
  Schema.Never,
).annotate({ identifier: "EmbeddedDestinationSettings" });

const RtmpCaptionInfoDestinationSettings = Schema.Record(
  Schema.String,
  Schema.Never,
).annotate({ identifier: "RtmpCaptionInfoDestinationSettings" });

const Scte27DestinationSettings = Schema.Record(
  Schema.String,
  Schema.Never,
).annotate({ identifier: "Scte27DestinationSettings" });

const CaptionDestinationSettings = Schema.Struct({
  AribDestinationSettings: Schema.optionalKey(AribDestinationSettings),
  EbuTtDDestinationSettings: Schema.optionalKey(EbuTtDDestinationSettings),
  SmpteTtDestinationSettings: Schema.optionalKey(SmpteTtDestinationSettings),
  EmbeddedPlusScte20DestinationSettings: Schema.optionalKey(
    EmbeddedPlusScte20DestinationSettings,
  ),
  TtmlDestinationSettings: Schema.optionalKey(TtmlDestinationSettings),
  Scte20PlusEmbeddedDestinationSettings: Schema.optionalKey(
    Scte20PlusEmbeddedDestinationSettings,
  ),
  DvbSubDestinationSettings: Schema.optionalKey(DvbSubDestinationSettings),
  TeletextDestinationSettings: Schema.optionalKey(TeletextDestinationSettings),
  BurnInDestinationSettings: Schema.optionalKey(BurnInDestinationSettings),
  WebvttDestinationSettings: Schema.optionalKey(WebvttDestinationSettings),
  EmbeddedDestinationSettings: Schema.optionalKey(EmbeddedDestinationSettings),
  RtmpCaptionInfoDestinationSettings: Schema.optionalKey(
    RtmpCaptionInfoDestinationSettings,
  ),
  Scte27DestinationSettings: Schema.optionalKey(Scte27DestinationSettings),
}).annotate({ identifier: "CaptionDestinationSettings" });

const CaptionDescription = Schema.Struct({
  DestinationSettings: Schema.optionalKey(CaptionDestinationSettings),
  LanguageCode: Schema.optionalKey(Schema.String),
  LanguageDescription: Schema.optionalKey(Schema.String),
  Accessibility: Schema.optionalKey(Schema.String),
  DvbDashAccessibility: Schema.optionalKey(Schema.String),
  CaptionSelectorName: Schema.optionalKey(Schema.String),
  CaptionDashRoles: Schema.optionalKey(Schema.Array(Schema.String)),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CaptionDescription" });

const Scte35SpliceInsert = Schema.Struct({
  AdAvailOffset: Schema.optionalKey(Schema.Int),
  WebDeliveryAllowedFlag: Schema.optionalKey(Schema.String),
  NoRegionalBlackoutFlag: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Scte35SpliceInsert" });

const Scte35TimeSignalApos = Schema.Struct({
  AdAvailOffset: Schema.optionalKey(Schema.Int),
  WebDeliveryAllowedFlag: Schema.optionalKey(Schema.String),
  NoRegionalBlackoutFlag: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Scte35TimeSignalApos" });

const Esam = Schema.Struct({
  AdAvailOffset: Schema.optionalKey(Schema.Int),
  ZoneIdentity: Schema.optionalKey(Schema.String),
  AcquisitionPointId: Schema.optionalKey(Schema.String),
  PoisEndpoint: Schema.optionalKey(Schema.String),
  Username: Schema.optionalKey(Schema.String),
  PasswordParam: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Esam" });

const AvailSettings = Schema.Struct({
  Scte35SpliceInsert: Schema.optionalKey(Scte35SpliceInsert),
  Scte35TimeSignalApos: Schema.optionalKey(Scte35TimeSignalApos),
  Esam: Schema.optionalKey(Esam),
}).annotate({ identifier: "AvailSettings" });

const AvailConfiguration = Schema.Struct({
  Scte35SegmentationScope: Schema.optionalKey(Schema.String),
  AvailSettings: Schema.optionalKey(AvailSettings),
}).annotate({ identifier: "AvailConfiguration" });

const ColorCorrection = Schema.Struct({
  OutputColorSpace: Schema.optionalKey(Schema.String),
  InputColorSpace: Schema.optionalKey(Schema.String),
  Uri: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ColorCorrection" });

const ColorCorrectionSettings = Schema.Struct({
  GlobalColorCorrections: Schema.optionalKey(Schema.Array(ColorCorrection)),
}).annotate({ identifier: "ColorCorrectionSettings" });

const MediaPackageV2DestinationSettings = Schema.Struct({
  HlsDefault: Schema.optionalKey(Schema.String),
  AudioRenditionSets: Schema.optionalKey(Schema.String),
  AudioGroupId: Schema.optionalKey(Schema.String),
  HlsAutoSelect: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MediaPackageV2DestinationSettings" });

const MediaPackageOutputSettings = Schema.Struct({
  MediaPackageV2DestinationSettings: Schema.optionalKey(
    MediaPackageV2DestinationSettings,
  ),
}).annotate({ identifier: "MediaPackageOutputSettings" });

const MsSmoothOutputSettings = Schema.Struct({
  NameModifier: Schema.optionalKey(Schema.String),
  H265PackagingType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MsSmoothOutputSettings" });

const FrameCaptureOutputSettings = Schema.Struct({
  NameModifier: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "FrameCaptureOutputSettings" });

const Fmp4HlsSettings = Schema.Struct({
  AudioRenditionSets: Schema.optionalKey(Schema.String),
  NielsenId3Behavior: Schema.optionalKey(Schema.String),
  TimedMetadataBehavior: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Fmp4HlsSettings" });

const FrameCaptureHlsSettings = Schema.Record(
  Schema.String,
  Schema.Never,
).annotate({ identifier: "FrameCaptureHlsSettings" });

const M3u8Settings = Schema.Struct({
  PatInterval: Schema.optionalKey(Schema.Int),
  ProgramNum: Schema.optionalKey(Schema.Int),
  PcrPeriod: Schema.optionalKey(Schema.Int),
  PmtInterval: Schema.optionalKey(Schema.Int),
  KlvDataPids: Schema.optionalKey(Schema.String),
  NielsenId3Behavior: Schema.optionalKey(Schema.String),
  PcrPid: Schema.optionalKey(Schema.String),
  VideoPid: Schema.optionalKey(Schema.String),
  AudioFramesPerPes: Schema.optionalKey(Schema.Int),
  TransportStreamId: Schema.optionalKey(Schema.Int),
  PmtPid: Schema.optionalKey(Schema.String),
  Scte35Pid: Schema.optionalKey(Schema.String),
  Scte35Behavior: Schema.optionalKey(Schema.String),
  KlvBehavior: Schema.optionalKey(Schema.String),
  EcmPid: Schema.optionalKey(Schema.String),
  TimedMetadataPid: Schema.optionalKey(Schema.String),
  AudioPids: Schema.optionalKey(Schema.String),
  PcrControl: Schema.optionalKey(Schema.String),
  TimedMetadataBehavior: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "M3u8Settings" });

const StandardHlsSettings = Schema.Struct({
  AudioRenditionSets: Schema.optionalKey(Schema.String),
  M3u8Settings: Schema.optionalKey(M3u8Settings),
}).annotate({ identifier: "StandardHlsSettings" });

const AudioOnlyHlsSettings = Schema.Struct({
  SegmentType: Schema.optionalKey(Schema.String),
  AudioTrackType: Schema.optionalKey(Schema.String),
  AudioGroupId: Schema.optionalKey(Schema.String),
  AudioOnlyImage: Schema.optionalKey(InputLocation),
}).annotate({ identifier: "AudioOnlyHlsSettings" });

const HlsSettings = Schema.Struct({
  Fmp4HlsSettings: Schema.optionalKey(Fmp4HlsSettings),
  FrameCaptureHlsSettings: Schema.optionalKey(FrameCaptureHlsSettings),
  StandardHlsSettings: Schema.optionalKey(StandardHlsSettings),
  AudioOnlyHlsSettings: Schema.optionalKey(AudioOnlyHlsSettings),
}).annotate({ identifier: "HlsSettings" });

const HlsOutputSettings = Schema.Struct({
  HlsSettings: Schema.optionalKey(HlsSettings),
  NameModifier: Schema.optionalKey(Schema.String),
  H265PackagingType: Schema.optionalKey(Schema.String),
  SegmentModifier: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "HlsOutputSettings" });

const OutputLocationRef = Schema.Struct({
  DestinationRefId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "OutputLocationRef" });

const RtmpOutputSettings = Schema.Struct({
  Destination: Schema.optionalKey(OutputLocationRef),
  CertificateMode: Schema.optionalKey(Schema.String),
  NumRetries: Schema.optionalKey(Schema.Int),
  ConnectionRetryInterval: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "RtmpOutputSettings" });

const FecOutputSettings = Schema.Struct({
  ColumnDepth: Schema.optionalKey(Schema.Int),
  IncludeFec: Schema.optionalKey(Schema.String),
  RowLength: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "FecOutputSettings" });

const DvbNitSettings = Schema.Struct({
  NetworkName: Schema.optionalKey(Schema.String),
  NetworkId: Schema.optionalKey(Schema.Int),
  RepInterval: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "DvbNitSettings" });

const DvbTdtSettings = Schema.Struct({
  RepInterval: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "DvbTdtSettings" });

const DvbSdtSettings = Schema.Struct({
  ServiceProviderName: Schema.optionalKey(Schema.String),
  OutputSdt: Schema.optionalKey(Schema.String),
  ServiceName: Schema.optionalKey(Schema.String),
  RepInterval: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "DvbSdtSettings" });

const M2tsSettings = Schema.Struct({
  EtvPlatformPid: Schema.optionalKey(Schema.String),
  AribCaptionsPid: Schema.optionalKey(Schema.String),
  EbpPlacement: Schema.optionalKey(Schema.String),
  DvbSubPids: Schema.optionalKey(Schema.String),
  SegmentationStyle: Schema.optionalKey(Schema.String),
  Klv: Schema.optionalKey(Schema.String),
  Scte35PrerollPullupMilliseconds: Schema.optionalKey(Schema.Finite),
  TimedMetadataBehavior: Schema.optionalKey(Schema.String),
  DvbTeletextPid: Schema.optionalKey(Schema.String),
  Scte35Control: Schema.optionalKey(Schema.String),
  PcrPeriod: Schema.optionalKey(Schema.Int),
  SegmentationTime: Schema.optionalKey(Schema.Finite),
  CcDescriptor: Schema.optionalKey(Schema.String),
  PmtPid: Schema.optionalKey(Schema.String),
  DvbNitSettings: Schema.optionalKey(DvbNitSettings),
  EtvSignalPid: Schema.optionalKey(Schema.String),
  Arib: Schema.optionalKey(Schema.String),
  TimedMetadataPid: Schema.optionalKey(Schema.String),
  AudioPids: Schema.optionalKey(Schema.String),
  AudioBufferModel: Schema.optionalKey(Schema.String),
  Ebif: Schema.optionalKey(Schema.String),
  PcrControl: Schema.optionalKey(Schema.String),
  PatInterval: Schema.optionalKey(Schema.Int),
  ProgramNum: Schema.optionalKey(Schema.Int),
  RateMode: Schema.optionalKey(Schema.String),
  KlvDataPids: Schema.optionalKey(Schema.String),
  NullPacketBitrate: Schema.optionalKey(Schema.Finite),
  PmtInterval: Schema.optionalKey(Schema.Int),
  EsRateInPes: Schema.optionalKey(Schema.String),
  VideoPid: Schema.optionalKey(Schema.String),
  TransportStreamId: Schema.optionalKey(Schema.Int),
  Scte35Pid: Schema.optionalKey(Schema.String),
  AudioStreamType: Schema.optionalKey(Schema.String),
  EbpLookaheadMs: Schema.optionalKey(Schema.Int),
  DvbTdtSettings: Schema.optionalKey(DvbTdtSettings),
  EbpAudioInterval: Schema.optionalKey(Schema.String),
  FragmentTime: Schema.optionalKey(Schema.Finite),
  NielsenId3Behavior: Schema.optionalKey(Schema.String),
  PcrPid: Schema.optionalKey(Schema.String),
  AudioFramesPerPes: Schema.optionalKey(Schema.Int),
  AbsentInputAudioBehavior: Schema.optionalKey(Schema.String),
  Bitrate: Schema.optionalKey(Schema.Int),
  Scte27Pids: Schema.optionalKey(Schema.String),
  SegmentationMarkers: Schema.optionalKey(Schema.String),
  DvbSdtSettings: Schema.optionalKey(DvbSdtSettings),
  BufferModel: Schema.optionalKey(Schema.String),
  EcmPid: Schema.optionalKey(Schema.String),
  AribCaptionsPidControl: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "M2tsSettings" });

const UdpContainerSettings = Schema.Struct({
  M2tsSettings: Schema.optionalKey(M2tsSettings),
}).annotate({ identifier: "UdpContainerSettings" });

const UdpOutputSettings = Schema.Struct({
  Destination: Schema.optionalKey(OutputLocationRef),
  FecOutputSettings: Schema.optionalKey(FecOutputSettings),
  BufferMsec: Schema.optionalKey(Schema.Int),
  ContainerSettings: Schema.optionalKey(UdpContainerSettings),
}).annotate({ identifier: "UdpOutputSettings" });

const MultiplexM2tsSettings = Schema.Struct({
  Scte35Control: Schema.optionalKey(Schema.String),
  PcrPeriod: Schema.optionalKey(Schema.Int),
  NielsenId3Behavior: Schema.optionalKey(Schema.String),
  EsRateInPes: Schema.optionalKey(Schema.String),
  CcDescriptor: Schema.optionalKey(Schema.String),
  AudioFramesPerPes: Schema.optionalKey(Schema.Int),
  AbsentInputAudioBehavior: Schema.optionalKey(Schema.String),
  AudioStreamType: Schema.optionalKey(Schema.String),
  Klv: Schema.optionalKey(Schema.String),
  Arib: Schema.optionalKey(Schema.String),
  AudioBufferModel: Schema.optionalKey(Schema.String),
  Ebif: Schema.optionalKey(Schema.String),
  Scte35PrerollPullupMilliseconds: Schema.optionalKey(Schema.Finite),
  PcrControl: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MultiplexM2tsSettings" });

const MultiplexContainerSettings = Schema.Struct({
  MultiplexM2tsSettings: Schema.optionalKey(MultiplexM2tsSettings),
}).annotate({ identifier: "MultiplexContainerSettings" });

const MultiplexOutputSettings = Schema.Struct({
  Destination: Schema.optionalKey(OutputLocationRef),
  ContainerSettings: Schema.optionalKey(MultiplexContainerSettings),
}).annotate({ identifier: "MultiplexOutputSettings" });

const MediaConnectRouterOutputConnectionMap = Schema.Struct({
  Pipeline0: Schema.optionalKey(Schema.String),
  Pipeline1: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MediaConnectRouterOutputConnectionMap" });

const MediaConnectRouterContainerSettings = Schema.Struct({
  M2tsSettings: Schema.optionalKey(M2tsSettings),
}).annotate({ identifier: "MediaConnectRouterContainerSettings" });

const MediaConnectRouterOutputSettings = Schema.Struct({
  Destination: Schema.optionalKey(OutputLocationRef),
  ConnectedRouterInputs: Schema.optionalKey(
    MediaConnectRouterOutputConnectionMap,
  ),
  ContainerSettings: Schema.optionalKey(MediaConnectRouterContainerSettings),
}).annotate({ identifier: "MediaConnectRouterOutputSettings" });

const CmafIngestOutputSettings = Schema.Struct({
  NameModifier: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CmafIngestOutputSettings" });

const SrtOutputSettings = Schema.Struct({
  EncryptionType: Schema.optionalKey(Schema.String),
  Destination: Schema.optionalKey(OutputLocationRef),
  BufferMsec: Schema.optionalKey(Schema.Int),
  ContainerSettings: Schema.optionalKey(UdpContainerSettings),
  Latency: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "SrtOutputSettings" });

const RawSettings = Schema.Record(Schema.String, Schema.Never).annotate({
  identifier: "RawSettings",
});

const ArchiveContainerSettings = Schema.Struct({
  M2tsSettings: Schema.optionalKey(M2tsSettings),
  RawSettings: Schema.optionalKey(RawSettings),
}).annotate({ identifier: "ArchiveContainerSettings" });

const ArchiveOutputSettings = Schema.Struct({
  Extension: Schema.optionalKey(Schema.String),
  NameModifier: Schema.optionalKey(Schema.String),
  ContainerSettings: Schema.optionalKey(ArchiveContainerSettings),
}).annotate({ identifier: "ArchiveOutputSettings" });

const OutputSettings = Schema.Struct({
  MediaPackageOutputSettings: Schema.optionalKey(MediaPackageOutputSettings),
  MsSmoothOutputSettings: Schema.optionalKey(MsSmoothOutputSettings),
  FrameCaptureOutputSettings: Schema.optionalKey(FrameCaptureOutputSettings),
  HlsOutputSettings: Schema.optionalKey(HlsOutputSettings),
  RtmpOutputSettings: Schema.optionalKey(RtmpOutputSettings),
  UdpOutputSettings: Schema.optionalKey(UdpOutputSettings),
  MultiplexOutputSettings: Schema.optionalKey(MultiplexOutputSettings),
  MediaConnectRouterOutputSettings: Schema.optionalKey(
    MediaConnectRouterOutputSettings,
  ),
  CmafIngestOutputSettings: Schema.optionalKey(CmafIngestOutputSettings),
  SrtOutputSettings: Schema.optionalKey(SrtOutputSettings),
  ArchiveOutputSettings: Schema.optionalKey(ArchiveOutputSettings),
}).annotate({ identifier: "OutputSettings" });

const Output = Schema.Struct({
  OutputSettings: Schema.optionalKey(OutputSettings),
  CaptionDescriptionNames: Schema.optionalKey(Schema.Array(Schema.String)),
  AudioDescriptionNames: Schema.optionalKey(Schema.Array(Schema.String)),
  OutputName: Schema.optionalKey(Schema.String),
  VideoDescriptionName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Output" });

const StaticKeySettings = Schema.Struct({
  KeyProviderServer: Schema.optionalKey(InputLocation),
  StaticKeyValue: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "StaticKeySettings" });

const KeyProviderSettings = Schema.Struct({
  StaticKeySettings: Schema.optionalKey(StaticKeySettings),
}).annotate({ identifier: "KeyProviderSettings" });

const CaptionLanguageMapping = Schema.Struct({
  LanguageCode: Schema.optionalKey(Schema.String),
  LanguageDescription: Schema.optionalKey(Schema.String),
  CaptionChannel: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "CaptionLanguageMapping" });

const HlsWebdavSettings = Schema.Struct({
  FilecacheDuration: Schema.optionalKey(Schema.Int),
  RestartDelay: Schema.optionalKey(Schema.Int),
  NumRetries: Schema.optionalKey(Schema.Int),
  ConnectionRetryInterval: Schema.optionalKey(Schema.Int),
  HttpTransferMode: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "HlsWebdavSettings" });

const HlsS3Settings = Schema.Struct({
  CannedAcl: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "HlsS3Settings" });

const HlsBasicPutSettings = Schema.Struct({
  FilecacheDuration: Schema.optionalKey(Schema.Int),
  RestartDelay: Schema.optionalKey(Schema.Int),
  NumRetries: Schema.optionalKey(Schema.Int),
  ConnectionRetryInterval: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "HlsBasicPutSettings" });

const HlsMediaStoreSettings = Schema.Struct({
  FilecacheDuration: Schema.optionalKey(Schema.Int),
  MediaStoreStorageClass: Schema.optionalKey(Schema.String),
  RestartDelay: Schema.optionalKey(Schema.Int),
  NumRetries: Schema.optionalKey(Schema.Int),
  ConnectionRetryInterval: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "HlsMediaStoreSettings" });

const HlsAkamaiSettings = Schema.Struct({
  Salt: Schema.optionalKey(Schema.String),
  FilecacheDuration: Schema.optionalKey(Schema.Int),
  NumRetries: Schema.optionalKey(Schema.Int),
  Token: Schema.optionalKey(Schema.String),
  RestartDelay: Schema.optionalKey(Schema.Int),
  ConnectionRetryInterval: Schema.optionalKey(Schema.Int),
  HttpTransferMode: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "HlsAkamaiSettings" });

const HlsCdnSettings = Schema.Struct({
  HlsWebdavSettings: Schema.optionalKey(HlsWebdavSettings),
  HlsS3Settings: Schema.optionalKey(HlsS3Settings),
  HlsBasicPutSettings: Schema.optionalKey(HlsBasicPutSettings),
  HlsMediaStoreSettings: Schema.optionalKey(HlsMediaStoreSettings),
  HlsAkamaiSettings: Schema.optionalKey(HlsAkamaiSettings),
}).annotate({ identifier: "HlsCdnSettings" });

const HlsGroupSettings = Schema.Struct({
  SegmentationMode: Schema.optionalKey(Schema.String),
  Destination: Schema.optionalKey(OutputLocationRef),
  CodecSpecification: Schema.optionalKey(Schema.String),
  IvSource: Schema.optionalKey(Schema.String),
  TimedMetadataId3Frame: Schema.optionalKey(Schema.String),
  KeyFormatVersions: Schema.optionalKey(Schema.String),
  RedundantManifest: Schema.optionalKey(Schema.String),
  OutputSelection: Schema.optionalKey(Schema.String),
  KeyProviderSettings: Schema.optionalKey(KeyProviderSettings),
  StreamInfResolution: Schema.optionalKey(Schema.String),
  CaptionLanguageMappings: Schema.optionalKey(
    Schema.Array(CaptionLanguageMapping),
  ),
  HlsId3SegmentTagging: Schema.optionalKey(Schema.String),
  IFrameOnlyPlaylists: Schema.optionalKey(Schema.String),
  CaptionLanguageSetting: Schema.optionalKey(Schema.String),
  KeepSegments: Schema.optionalKey(Schema.Int),
  ConstantIv: Schema.optionalKey(Schema.String),
  DirectoryStructure: Schema.optionalKey(Schema.String),
  EncryptionType: Schema.optionalKey(Schema.String),
  AdMarkers: Schema.optionalKey(Schema.Array(Schema.String)),
  HlsCdnSettings: Schema.optionalKey(HlsCdnSettings),
  IndexNSegments: Schema.optionalKey(Schema.Int),
  DiscontinuityTags: Schema.optionalKey(Schema.String),
  InputLossAction: Schema.optionalKey(Schema.String),
  Mode: Schema.optionalKey(Schema.String),
  TsFileMode: Schema.optionalKey(Schema.String),
  BaseUrlManifest1: Schema.optionalKey(Schema.String),
  ClientCache: Schema.optionalKey(Schema.String),
  MinSegmentLength: Schema.optionalKey(Schema.Int),
  KeyFormat: Schema.optionalKey(Schema.String),
  IvInManifest: Schema.optionalKey(Schema.String),
  BaseUrlContent1: Schema.optionalKey(Schema.String),
  ProgramDateTimeClock: Schema.optionalKey(Schema.String),
  ManifestCompression: Schema.optionalKey(Schema.String),
  ManifestDurationFormat: Schema.optionalKey(Schema.String),
  TimedMetadataId3Period: Schema.optionalKey(Schema.Int),
  IncompleteSegmentBehavior: Schema.optionalKey(Schema.String),
  ProgramDateTimePeriod: Schema.optionalKey(Schema.Int),
  SegmentLength: Schema.optionalKey(Schema.Int),
  TimestampDeltaMilliseconds: Schema.optionalKey(Schema.Int),
  ProgramDateTime: Schema.optionalKey(Schema.String),
  SegmentsPerSubdirectory: Schema.optionalKey(Schema.Int),
  BaseUrlContent: Schema.optionalKey(Schema.String),
  BaseUrlManifest: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "HlsGroupSettings" });

const FrameCaptureS3Settings = Schema.Struct({
  CannedAcl: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "FrameCaptureS3Settings" });

const FrameCaptureCdnSettings = Schema.Struct({
  FrameCaptureS3Settings: Schema.optionalKey(FrameCaptureS3Settings),
}).annotate({ identifier: "FrameCaptureCdnSettings" });

const FrameCaptureGroupSettings = Schema.Struct({
  FrameCaptureCdnSettings: Schema.optionalKey(FrameCaptureCdnSettings),
  Destination: Schema.optionalKey(OutputLocationRef),
}).annotate({ identifier: "FrameCaptureGroupSettings" });

const MultiplexGroupSettings = Schema.Record(
  Schema.String,
  Schema.Never,
).annotate({ identifier: "MultiplexGroupSettings" });

const SrtGroupSettings = Schema.Struct({
  InputLossAction: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SrtGroupSettings" });

const MediaConnectRouterGroupSettings = Schema.Struct({
  AvailabilityZones: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "MediaConnectRouterGroupSettings" });

const ArchiveS3Settings = Schema.Struct({
  CannedAcl: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ArchiveS3Settings" });

const ArchiveCdnSettings = Schema.Struct({
  ArchiveS3Settings: Schema.optionalKey(ArchiveS3Settings),
}).annotate({ identifier: "ArchiveCdnSettings" });

const ArchiveGroupSettings = Schema.Struct({
  Destination: Schema.optionalKey(OutputLocationRef),
  ArchiveCdnSettings: Schema.optionalKey(ArchiveCdnSettings),
  RolloverInterval: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "ArchiveGroupSettings" });

const MediaPackageAdditionalDestinations = Schema.Struct({
  Destination: Schema.optionalKey(OutputLocationRef),
}).annotate({ identifier: "MediaPackageAdditionalDestinations" });

const MediaPackageV2GroupSettings = Schema.Struct({
  CaptionLanguageMappings: Schema.optionalKey(
    Schema.Array(CaptionLanguageMapping),
  ),
  Scte35Type: Schema.optionalKey(Schema.String),
  SegmentLengthUnits: Schema.optionalKey(Schema.String),
  TimedMetadataId3Frame: Schema.optionalKey(Schema.String),
  TimedMetadataId3Period: Schema.optionalKey(Schema.Int),
  TimedMetadataPassthrough: Schema.optionalKey(Schema.String),
  AdditionalDestinations: Schema.optionalKey(
    Schema.Array(MediaPackageAdditionalDestinations),
  ),
  NielsenId3Behavior: Schema.optionalKey(Schema.String),
  KlvBehavior: Schema.optionalKey(Schema.String),
  Id3Behavior: Schema.optionalKey(Schema.String),
  SegmentLength: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "MediaPackageV2GroupSettings" });

const MediaPackageGroupSettings = Schema.Struct({
  MediapackageV2GroupSettings: Schema.optionalKey(MediaPackageV2GroupSettings),
  Destination: Schema.optionalKey(OutputLocationRef),
}).annotate({ identifier: "MediaPackageGroupSettings" });

const UdpGroupSettings = Schema.Struct({
  TimedMetadataId3Frame: Schema.optionalKey(Schema.String),
  TimedMetadataId3Period: Schema.optionalKey(Schema.Int),
  InputLossAction: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "UdpGroupSettings" });

const MsSmoothGroupSettings = Schema.Struct({
  SegmentationMode: Schema.optionalKey(Schema.String),
  Destination: Schema.optionalKey(OutputLocationRef),
  EventStopBehavior: Schema.optionalKey(Schema.String),
  FilecacheDuration: Schema.optionalKey(Schema.Int),
  CertificateMode: Schema.optionalKey(Schema.String),
  AcquisitionPointId: Schema.optionalKey(Schema.String),
  StreamManifestBehavior: Schema.optionalKey(Schema.String),
  InputLossAction: Schema.optionalKey(Schema.String),
  FragmentLength: Schema.optionalKey(Schema.Int),
  RestartDelay: Schema.optionalKey(Schema.Int),
  SparseTrackType: Schema.optionalKey(Schema.String),
  EventIdMode: Schema.optionalKey(Schema.String),
  TimestampOffsetMode: Schema.optionalKey(Schema.String),
  AudioOnlyTimecodeControl: Schema.optionalKey(Schema.String),
  NumRetries: Schema.optionalKey(Schema.Int),
  TimestampOffset: Schema.optionalKey(Schema.String),
  EventId: Schema.optionalKey(Schema.String),
  SendDelayMs: Schema.optionalKey(Schema.Int),
  ConnectionRetryInterval: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "MsSmoothGroupSettings" });

const RtmpGroupSettings = Schema.Struct({
  AuthenticationScheme: Schema.optionalKey(Schema.String),
  CacheLength: Schema.optionalKey(Schema.Int),
  AdMarkers: Schema.optionalKey(Schema.Array(Schema.String)),
  IncludeFillerNalUnits: Schema.optionalKey(Schema.String),
  InputLossAction: Schema.optionalKey(Schema.String),
  RestartDelay: Schema.optionalKey(Schema.Int),
  CaptionData: Schema.optionalKey(Schema.String),
  CacheFullBehavior: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "RtmpGroupSettings" });

const CmafIngestCaptionLanguageMapping = Schema.Struct({
  LanguageCode: Schema.optionalKey(Schema.String),
  CaptionChannel: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "CmafIngestCaptionLanguageMapping" });

const AdditionalDestinations = Schema.Struct({
  Destination: Schema.optionalKey(OutputLocationRef),
}).annotate({ identifier: "AdditionalDestinations" });

const CmafIngestGroupSettings = Schema.Struct({
  Destination: Schema.optionalKey(OutputLocationRef),
  KlvNameModifier: Schema.optionalKey(Schema.String),
  Scte35Type: Schema.optionalKey(Schema.String),
  TimedMetadataId3Frame: Schema.optionalKey(Schema.String),
  TimedMetadataPassthrough: Schema.optionalKey(Schema.String),
  NielsenId3Behavior: Schema.optionalKey(Schema.String),
  Scte35NameModifier: Schema.optionalKey(Schema.String),
  CaptionLanguageMappings: Schema.optionalKey(
    Schema.Array(CmafIngestCaptionLanguageMapping),
  ),
  SegmentLengthUnits: Schema.optionalKey(Schema.String),
  TimedMetadataId3Period: Schema.optionalKey(Schema.Int),
  AdditionalDestinations: Schema.optionalKey(
    Schema.Array(AdditionalDestinations),
  ),
  NielsenId3NameModifier: Schema.optionalKey(Schema.String),
  KlvBehavior: Schema.optionalKey(Schema.String),
  SegmentLength: Schema.optionalKey(Schema.Int),
  Id3Behavior: Schema.optionalKey(Schema.String),
  SendDelayMs: Schema.optionalKey(Schema.Int),
  Id3NameModifier: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CmafIngestGroupSettings" });

const OutputGroupSettings = Schema.Struct({
  HlsGroupSettings: Schema.optionalKey(HlsGroupSettings),
  FrameCaptureGroupSettings: Schema.optionalKey(FrameCaptureGroupSettings),
  MultiplexGroupSettings: Schema.optionalKey(MultiplexGroupSettings),
  SrtGroupSettings: Schema.optionalKey(SrtGroupSettings),
  MediaConnectRouterGroupSettings: Schema.optionalKey(
    MediaConnectRouterGroupSettings,
  ),
  ArchiveGroupSettings: Schema.optionalKey(ArchiveGroupSettings),
  MediaPackageGroupSettings: Schema.optionalKey(MediaPackageGroupSettings),
  UdpGroupSettings: Schema.optionalKey(UdpGroupSettings),
  MsSmoothGroupSettings: Schema.optionalKey(MsSmoothGroupSettings),
  RtmpGroupSettings: Schema.optionalKey(RtmpGroupSettings),
  CmafIngestGroupSettings: Schema.optionalKey(CmafIngestGroupSettings),
}).annotate({ identifier: "OutputGroupSettings" });

const OutputGroup = Schema.Struct({
  Outputs: Schema.optionalKey(Schema.Array(Output)),
  OutputGroupSettings: Schema.optionalKey(OutputGroupSettings),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "OutputGroup" });

const AvailBlanking = Schema.Struct({
  State: Schema.optionalKey(Schema.String),
  AvailBlankingImage: Schema.optionalKey(InputLocation),
}).annotate({ identifier: "AvailBlanking" });

const NielsenConfiguration = Schema.Struct({
  DistributorId: Schema.optionalKey(Schema.String),
  NielsenPcmToId3Tagging: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "NielsenConfiguration" });

const BlackoutSlate = Schema.Struct({
  NetworkId: Schema.optionalKey(Schema.String),
  NetworkEndBlackoutImage: Schema.optionalKey(InputLocation),
  NetworkEndBlackout: Schema.optionalKey(Schema.String),
  State: Schema.optionalKey(Schema.String),
  BlackoutSlateImage: Schema.optionalKey(InputLocation),
}).annotate({ identifier: "BlackoutSlate" });

const TimecodeConfig = Schema.Struct({
  SyncThreshold: Schema.optionalKey(Schema.Int),
  Source: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "TimecodeConfig" });

const EncoderSettings = Schema.Struct({
  AudioDescriptions: Schema.optionalKey(Schema.Array(AudioDescription)),
  VideoDescriptions: Schema.optionalKey(Schema.Array(VideoDescription)),
  GlobalConfiguration: Schema.optionalKey(GlobalConfiguration),
  MotionGraphicsConfiguration: Schema.optionalKey(MotionGraphicsConfiguration),
  ThumbnailConfiguration: Schema.optionalKey(ThumbnailConfiguration),
  FeatureActivations: Schema.optionalKey(FeatureActivations),
  CaptionDescriptions: Schema.optionalKey(Schema.Array(CaptionDescription)),
  AvailConfiguration: Schema.optionalKey(AvailConfiguration),
  ColorCorrectionSettings: Schema.optionalKey(ColorCorrectionSettings),
  OutputGroups: Schema.optionalKey(Schema.Array(OutputGroup)),
  AvailBlanking: Schema.optionalKey(AvailBlanking),
  NielsenConfiguration: Schema.optionalKey(NielsenConfiguration),
  BlackoutSlate: Schema.optionalKey(BlackoutSlate),
  TimecodeConfig: Schema.optionalKey(TimecodeConfig),
}).annotate({ identifier: "EncoderSettings" });

const PrimaryChannelSettings = Schema.Struct({
  LinkedChannelType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PrimaryChannelSettings" });

const FollowerChannelSettings = Schema.Struct({
  PrimaryChannelArn: Schema.optionalKey(Schema.String),
  LinkedChannelType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "FollowerChannelSettings" });

const LinkedChannelSettings = Schema.Struct({
  PrimaryChannelSettings: Schema.optionalKey(PrimaryChannelSettings),
  FollowerChannelSettings: Schema.optionalKey(FollowerChannelSettings),
}).annotate({ identifier: "LinkedChannelSettings" });

const AnywhereSettings = Schema.Struct({
  ChannelPlacementGroupId: Schema.optionalKey(Schema.String),
  ClusterId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AnywhereSettings" });

const CdiInputSpecification = Schema.Struct({
  Resolution: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CdiInputSpecification" });

const AudioFeedInput = Schema.Struct({
  AudioSelectorName: Schema.optionalKey(Schema.String),
  FeedInput: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AudioFeedInput" });

const InferenceSettings = Schema.Struct({
  FeedArn: Schema.optionalKey(Schema.String),
  AudioFeedInputs: Schema.optionalKey(Schema.Array(AudioFeedInput)),
}).annotate({ identifier: "InferenceSettings" });

export type AWSChannelProps = typeof AWSChannelPropsSchema.Type;

export const AWSChannelResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "medialive",
  resource: "channel",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Vpc"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSChannelPropsSchema = annotateResourceSchema(
  Schema.Struct({
    InputAttachments: Schema.optionalKey(ResourceInputItems),
    InputSpecification: Schema.optionalKey(InputSpecification),
    ChannelSecurityGroups: Schema.optionalKey(ResourceInputItems_1),
    Destinations: Schema.optionalKey(ResourceInputItems_2),
    DryRun: Schema.optionalKey(Schema.Boolean),
    Vpc: Schema.optionalKey(VpcOutputSettings),
    ChannelEngineVersion: Schema.optionalKey(ChannelEngineVersionRequest),
    Maintenance: Schema.optionalKey(MaintenanceCreateSettings),
    LogLevel: Schema.optionalKey(Schema.String),
    RoleArn: Schema.optionalKey(Schema.String),
    Name: Schema.optionalKey(Schema.String),
    ChannelClass: Schema.optionalKey(Schema.String),
    EncoderSettings: Schema.optionalKey(EncoderSettings),
    LinkedChannelSettings: Schema.optionalKey(LinkedChannelSettings),
    AnywhereSettings: Schema.optionalKey(AnywhereSettings),
    CdiInputSpecification: Schema.optionalKey(CdiInputSpecification),
    Tags: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
    InferenceSettings: Schema.optionalKey(InferenceSettings),
  }),
  AWSChannelResourceSchema,
);

export type AWSChannelOutputs = typeof AWSChannelOutputsSchema.Type;

export const AWSChannelOutputsSchema = Schema.Struct({
  Inputs: Schema.optionalKey(Schema.Array(Schema.String)),
  Id: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
});

export type AWSChannelRequest = typeof AWSChannelRequestSchema.Type;

export const AWSChannelRequestSchema = Schema.Struct({
  InputAttachments: Schema.optionalKey(ResourceInputItems),
  InputSpecification: Schema.optionalKey(InputSpecification),
  ChannelSecurityGroups: Schema.optionalKey(ResourceInputItems_1),
  Destinations: Schema.optionalKey(ResourceInputItems_2),
  DryRun: Schema.optionalKey(Schema.Boolean),
  Vpc: Schema.optionalKey(VpcOutputSettings),
  ChannelEngineVersion: Schema.optionalKey(ChannelEngineVersionRequest),
  Maintenance: Schema.optionalKey(MaintenanceCreateSettings),
  LogLevel: Schema.optionalKey(Schema.String),
  RoleArn: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
  ChannelClass: Schema.optionalKey(Schema.String),
  EncoderSettings: Schema.optionalKey(EncoderSettings),
  LinkedChannelSettings: Schema.optionalKey(LinkedChannelSettings),
  AnywhereSettings: Schema.optionalKey(AnywhereSettings),
  CdiInputSpecification: Schema.optionalKey(CdiInputSpecification),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  InferenceSettings: Schema.optionalKey(InferenceSettings),
});

/**
 * The AWSChannelResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSChannelResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("medialive"),
  resource: Schema.tag("channel"),
});

/**
 * The AWSChannelResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSChannelResource<
  Props = AWSChannelProps,
> extends ResourceDeclaration<typeof AWSChannelResourceTypeSchema.Type, Props> {
  /**
   * The Inputs getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Inputs() {
    return this.readOutput(
      "Inputs",
      Schema.requiredKey(AWSChannelOutputsSchema.fields.Inputs),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSChannelOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSChannelOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSChannelOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSChannelOutputsSchema.fields, name);
  }
}

/**
 * The createAWSChannelDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSChannelDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSChannelResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSChannelResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSChannelResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSChannelResource(fields);
}

/**
 * The AWSChannel function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSChannel = Effect.fn("AWSChannel")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSChannelProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSChannelPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSChannelResourceTypeSchema,
    {
      propsSchema: AWSChannelPropsSchema,
      requestSchema: AWSChannelRequestSchema,
      outputsSchema: AWSChannelOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSChannelResource = createAWSChannelDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
