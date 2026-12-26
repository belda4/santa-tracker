import { s as sceneApi } from '../../_8bd78be3.js';
import '../../_7108bf0d.js';
var _globalExport;
(function () {
  var k = {};
  (function (a) {
    function b() {}
    a.inherit = function (a, m) {
      b.prototype = m.prototype;
      a.prototype = new b();
      a.prototype.constructor = a;
    };
    a.generateCallback = function (a, b) {
      return function () {
        b.apply(a, arguments);
      };
    };
    a.NVector = function (a) {
      void 0 === a && (a = 0);
      for (var b = Array(a || 0), p = 0; p < a; ++p) b[p] = 0;
      return b;
    };
    a.is = function (a, b) {
      return null === a ? !1 : b instanceof Function && a instanceof b || void 0 != a.constructor.__implements && a.constructor.__implements[b] ? !0 : !1;
    };
    a.parseUInt = function (a) {
      return Math.abs(parseInt(a));
    };
  })(k);
  var D = Array,
    N = k.NVector;
  "undefined" === typeof k && (k = {});
  "undefined" === typeof k.Collision && (k.Collision = {});
  "undefined" === typeof k.Collision.Shapes && (k.Collision.Shapes = {});
  "undefined" === typeof k.Common && (k.Common = {});
  "undefined" === typeof k.Common.Math && (k.Common.Math = {});
  "undefined" === typeof k.Dynamics && (k.Dynamics = {});
  "undefined" === typeof k.Dynamics.Contacts && (k.Dynamics.Contacts = {});
  "undefined" === typeof k.Dynamics.Controllers && (k.Dynamics.Controllers = {});
  "undefined" === typeof k.Dynamics.Joints && (k.Dynamics.Joints = {});
  (function () {
    function a() {
      a.b2AABB.apply(this, arguments);
    }
    function b() {
      b.b2Bound.apply(this, arguments);
    }
    function n() {
      n.b2BoundValues.apply(this, arguments);
      this.constructor === n && this.b2BoundValues.apply(this, arguments);
    }
    function m() {
      m.b2Collision.apply(this, arguments);
    }
    function p() {
      p.b2ContactID.apply(this, arguments);
      this.constructor === p && this.b2ContactID.apply(this, arguments);
    }
    function g() {
      g.b2ContactPoint.apply(this, arguments);
    }
    function y() {
      y.b2Distance.apply(this, arguments);
    }
    function h() {
      h.b2DistanceInput.apply(this, arguments);
    }
    function w() {
      w.b2DistanceOutput.apply(this, arguments);
    }
    function O() {
      O.b2DistanceProxy.apply(this, arguments);
    }
    function L() {
      L.b2DynamicTree.apply(this, arguments);
      this.constructor === L && this.b2DynamicTree.apply(this, arguments);
    }
    function z() {
      z.b2DynamicTreeBroadPhase.apply(this, arguments);
    }
    function B() {
      B.b2DynamicTreeNode.apply(this, arguments);
    }
    function x() {
      x.b2DynamicTreePair.apply(this, arguments);
    }
    function S() {
      S.b2Manifold.apply(this, arguments);
      this.constructor === S && this.b2Manifold.apply(this, arguments);
    }
    function T() {
      T.b2ManifoldPoint.apply(this, arguments);
      this.constructor === T && this.b2ManifoldPoint.apply(this, arguments);
    }
    function d() {
      d.b2Point.apply(this, arguments);
    }
    function P() {
      P.b2RayCastInput.apply(this, arguments);
      this.constructor === P && this.b2RayCastInput.apply(this, arguments);
    }
    function G() {
      G.b2RayCastOutput.apply(this, arguments);
    }
    function J() {
      J.b2Segment.apply(this, arguments);
    }
    function H() {
      H.b2SeparationFunction.apply(this, arguments);
    }
    function Q() {
      Q.b2Simplex.apply(this, arguments);
      this.constructor === Q && this.b2Simplex.apply(this, arguments);
    }
    function C() {
      C.b2SimplexCache.apply(this, arguments);
    }
    function V() {
      V.b2SimplexVertex.apply(this, arguments);
    }
    function I() {
      I.b2TimeOfImpact.apply(this, arguments);
    }
    function M() {
      M.b2TOIInput.apply(this, arguments);
    }
    function W() {
      W.b2WorldManifold.apply(this, arguments);
      this.constructor === W && this.b2WorldManifold.apply(this, arguments);
    }
    function R() {
      R.ClipVertex.apply(this, arguments);
    }
    function e() {
      e.Features.apply(this, arguments);
    }
    function r() {
      r.b2CircleShape.apply(this, arguments);
      this.constructor === r && this.b2CircleShape.apply(this, arguments);
    }
    function F() {
      F.b2EdgeChainDef.apply(this, arguments);
      this.constructor === F && this.b2EdgeChainDef.apply(this, arguments);
    }
    function f() {
      f.b2EdgeShape.apply(this, arguments);
      this.constructor === f && this.b2EdgeShape.apply(this, arguments);
    }
    function v() {
      v.b2MassData.apply(this, arguments);
    }
    function A() {
      A.b2PolygonShape.apply(this, arguments);
      this.constructor === A && this.b2PolygonShape.apply(this, arguments);
    }
    function K() {
      K.b2Shape.apply(this, arguments);
      this.constructor === K && this.b2Shape.apply(this, arguments);
    }
    function c() {
      c.b2Color.apply(this, arguments);
      this.constructor === c && this.b2Color.apply(this, arguments);
    }
    function l() {
      l.b2Settings.apply(this, arguments);
    }
    function u() {
      u.b2Mat22.apply(this, arguments);
      this.constructor === u && this.b2Mat22.apply(this, arguments);
    }
    function q() {
      q.b2Mat33.apply(this, arguments);
      this.constructor === q && this.b2Mat33.apply(this, arguments);
    }
    function t() {
      t.b2Math.apply(this, arguments);
    }
    function E() {
      E.b2Sweep.apply(this, arguments);
    }
    function da() {
      da.b2Transform.apply(this, arguments);
      this.constructor === da && this.b2Transform.apply(this, arguments);
    }
    function ea() {
      ea.b2Vec2.apply(this, arguments);
      this.constructor === ea && this.b2Vec2.apply(this, arguments);
    }
    function fa() {
      fa.b2Vec3.apply(this, arguments);
      this.constructor === fa && this.b2Vec3.apply(this, arguments);
    }
    function ha() {
      ha.b2Body.apply(this, arguments);
      this.constructor === ha && this.b2Body.apply(this, arguments);
    }
    function ia() {
      ia.b2BodyDef.apply(this, arguments);
      this.constructor === ia && this.b2BodyDef.apply(this, arguments);
    }
    function Qa() {
      Qa.b2ContactFilter.apply(this, arguments);
    }
    function Ra() {
      Ra.b2ContactImpulse.apply(this, arguments);
    }
    function Sa() {
      Sa.b2ContactListener.apply(this, arguments);
    }
    function ja() {
      ja.b2ContactManager.apply(this, arguments);
      this.constructor === ja && this.b2ContactManager.apply(this, arguments);
    }
    function ka() {
      ka.b2DebugDraw.apply(this, arguments);
      this.constructor === ka && this.b2DebugDraw.apply(this, arguments);
    }
    function Ta() {
      Ta.b2DestructionListener.apply(this, arguments);
    }
    function Ua() {
      Ua.b2FilterData.apply(this, arguments);
    }
    function la() {
      la.b2Fixture.apply(this, arguments);
      this.constructor === la && this.b2Fixture.apply(this, arguments);
    }
    function ma() {
      ma.b2FixtureDef.apply(this, arguments);
      this.constructor === ma && this.b2FixtureDef.apply(this, arguments);
    }
    function na() {
      na.b2Island.apply(this, arguments);
      this.constructor === na && this.b2Island.apply(this, arguments);
    }
    function Va() {
      Va.b2TimeStep.apply(this, arguments);
    }
    function oa() {
      oa.b2World.apply(this, arguments);
      this.constructor === oa && this.b2World.apply(this, arguments);
    }
    function Wa() {
      Wa.b2CircleContact.apply(this, arguments);
    }
    function pa() {
      pa.b2Contact.apply(this, arguments);
      this.constructor === pa && this.b2Contact.apply(this, arguments);
    }
    function qa() {
      qa.b2ContactConstraint.apply(this, arguments);
      this.constructor === qa && this.b2ContactConstraint.apply(this, arguments);
    }
    function Xa() {
      Xa.b2ContactConstraintPoint.apply(this, arguments);
    }
    function Ya() {
      Ya.b2ContactEdge.apply(this, arguments);
    }
    function ra() {
      ra.b2ContactFactory.apply(this, arguments);
      this.constructor === ra && this.b2ContactFactory.apply(this, arguments);
    }
    function Za() {
      Za.b2ContactRegister.apply(this, arguments);
    }
    function $a() {
      $a.b2ContactResult.apply(this, arguments);
    }
    function sa() {
      sa.b2ContactSolver.apply(this, arguments);
      this.constructor === sa && this.b2ContactSolver.apply(this, arguments);
    }
    function ab() {
      ab.b2EdgeAndCircleContact.apply(this, arguments);
    }
    function ta() {
      ta.b2NullContact.apply(this, arguments);
      this.constructor === ta && this.b2NullContact.apply(this, arguments);
    }
    function bb() {
      bb.b2PolyAndCircleContact.apply(this, arguments);
    }
    function cb() {
      cb.b2PolyAndEdgeContact.apply(this, arguments);
    }
    function db() {
      db.b2PolygonContact.apply(this, arguments);
    }
    function ua() {
      ua.b2PositionSolverManifold.apply(this, arguments);
      this.constructor === ua && this.b2PositionSolverManifold.apply(this, arguments);
    }
    function eb() {
      eb.b2BuoyancyController.apply(this, arguments);
    }
    function fb() {
      fb.b2ConstantAccelController.apply(this, arguments);
    }
    function gb() {
      gb.b2ConstantForceController.apply(this, arguments);
    }
    function hb() {
      hb.b2Controller.apply(this, arguments);
    }
    function ib() {
      ib.b2ControllerEdge.apply(this, arguments);
    }
    function jb() {
      jb.b2GravityController.apply(this, arguments);
    }
    function kb() {
      kb.b2TensorDampingController.apply(this, arguments);
    }
    function va() {
      va.b2DistanceJoint.apply(this, arguments);
      this.constructor === va && this.b2DistanceJoint.apply(this, arguments);
    }
    function wa() {
      wa.b2DistanceJointDef.apply(this, arguments);
      this.constructor === wa && this.b2DistanceJointDef.apply(this, arguments);
    }
    function xa() {
      xa.b2FrictionJoint.apply(this, arguments);
      this.constructor === xa && this.b2FrictionJoint.apply(this, arguments);
    }
    function ya() {
      ya.b2FrictionJointDef.apply(this, arguments);
      this.constructor === ya && this.b2FrictionJointDef.apply(this, arguments);
    }
    function za() {
      za.b2GearJoint.apply(this, arguments);
      this.constructor === za && this.b2GearJoint.apply(this, arguments);
    }
    function Aa() {
      Aa.b2GearJointDef.apply(this, arguments);
      this.constructor === Aa && this.b2GearJointDef.apply(this, arguments);
    }
    function lb() {
      lb.b2Jacobian.apply(this, arguments);
    }
    function Ba() {
      Ba.b2Joint.apply(this, arguments);
      this.constructor === Ba && this.b2Joint.apply(this, arguments);
    }
    function Ca() {
      Ca.b2JointDef.apply(this, arguments);
      this.constructor === Ca && this.b2JointDef.apply(this, arguments);
    }
    function mb() {
      mb.b2JointEdge.apply(this, arguments);
    }
    function Da() {
      Da.b2LineJoint.apply(this, arguments);
      this.constructor === Da && this.b2LineJoint.apply(this, arguments);
    }
    function Ea() {
      Ea.b2LineJointDef.apply(this, arguments);
      this.constructor === Ea && this.b2LineJointDef.apply(this, arguments);
    }
    function Fa() {
      Fa.b2MouseJoint.apply(this, arguments);
      this.constructor === Fa && this.b2MouseJoint.apply(this, arguments);
    }
    function Ga() {
      Ga.b2MouseJointDef.apply(this, arguments);
      this.constructor === Ga && this.b2MouseJointDef.apply(this, arguments);
    }
    function Ha() {
      Ha.b2PrismaticJoint.apply(this, arguments);
      this.constructor === Ha && this.b2PrismaticJoint.apply(this, arguments);
    }
    function Ia() {
      Ia.b2PrismaticJointDef.apply(this, arguments);
      this.constructor === Ia && this.b2PrismaticJointDef.apply(this, arguments);
    }
    function Ja() {
      Ja.b2PulleyJoint.apply(this, arguments);
      this.constructor === Ja && this.b2PulleyJoint.apply(this, arguments);
    }
    function Ka() {
      Ka.b2PulleyJointDef.apply(this, arguments);
      this.constructor === Ka && this.b2PulleyJointDef.apply(this, arguments);
    }
    function La() {
      La.b2RevoluteJoint.apply(this, arguments);
      this.constructor === La && this.b2RevoluteJoint.apply(this, arguments);
    }
    function Ma() {
      Ma.b2RevoluteJointDef.apply(this, arguments);
      this.constructor === Ma && this.b2RevoluteJointDef.apply(this, arguments);
    }
    function Na() {
      Na.b2WeldJoint.apply(this, arguments);
      this.constructor === Na && this.b2WeldJoint.apply(this, arguments);
    }
    function Oa() {
      Oa.b2WeldJointDef.apply(this, arguments);
      this.constructor === Oa && this.b2WeldJointDef.apply(this, arguments);
    }
    k.Collision.IBroadPhase = "Box2D.Collision.IBroadPhase";
    k.Collision.b2AABB = a;
    k.Collision.b2Bound = b;
    k.Collision.b2BoundValues = n;
    k.Collision.b2Collision = m;
    k.Collision.b2ContactID = p;
    k.Collision.b2ContactPoint = g;
    k.Collision.b2Distance = y;
    k.Collision.b2DistanceInput = h;
    k.Collision.b2DistanceOutput = w;
    k.Collision.b2DistanceProxy = O;
    k.Collision.b2DynamicTree = L;
    k.Collision.b2DynamicTreeBroadPhase = z;
    k.Collision.b2DynamicTreeNode = B;
    k.Collision.b2DynamicTreePair = x;
    k.Collision.b2Manifold = S;
    k.Collision.b2ManifoldPoint = T;
    k.Collision.b2Point = d;
    k.Collision.b2RayCastInput = P;
    k.Collision.b2RayCastOutput = G;
    k.Collision.b2Segment = J;
    k.Collision.b2SeparationFunction = H;
    k.Collision.b2Simplex = Q;
    k.Collision.b2SimplexCache = C;
    k.Collision.b2SimplexVertex = V;
    k.Collision.b2TimeOfImpact = I;
    k.Collision.b2TOIInput = M;
    k.Collision.b2WorldManifold = W;
    k.Collision.ClipVertex = R;
    k.Collision.Features = e;
    k.Collision.Shapes.b2CircleShape = r;
    k.Collision.Shapes.b2EdgeChainDef = F;
    k.Collision.Shapes.b2EdgeShape = f;
    k.Collision.Shapes.b2MassData = v;
    k.Collision.Shapes.b2PolygonShape = A;
    k.Collision.Shapes.b2Shape = K;
    k.Common.b2internal = "Box2D.Common.b2internal";
    k.Common.b2Color = c;
    k.Common.b2Settings = l;
    k.Common.Math.b2Mat22 = u;
    k.Common.Math.b2Mat33 = q;
    k.Common.Math.b2Math = t;
    k.Common.Math.b2Sweep = E;
    k.Common.Math.b2Transform = da;
    k.Common.Math.b2Vec2 = ea;
    k.Common.Math.b2Vec3 = fa;
    k.Dynamics.b2Body = ha;
    k.Dynamics.b2BodyDef = ia;
    k.Dynamics.b2ContactFilter = Qa;
    k.Dynamics.b2ContactImpulse = Ra;
    k.Dynamics.b2ContactListener = Sa;
    k.Dynamics.b2ContactManager = ja;
    k.Dynamics.b2DebugDraw = ka;
    k.Dynamics.b2DestructionListener = Ta;
    k.Dynamics.b2FilterData = Ua;
    k.Dynamics.b2Fixture = la;
    k.Dynamics.b2FixtureDef = ma;
    k.Dynamics.b2Island = na;
    k.Dynamics.b2TimeStep = Va;
    k.Dynamics.b2World = oa;
    k.Dynamics.Contacts.b2CircleContact = Wa;
    k.Dynamics.Contacts.b2Contact = pa;
    k.Dynamics.Contacts.b2ContactConstraint = qa;
    k.Dynamics.Contacts.b2ContactConstraintPoint = Xa;
    k.Dynamics.Contacts.b2ContactEdge = Ya;
    k.Dynamics.Contacts.b2ContactFactory = ra;
    k.Dynamics.Contacts.b2ContactRegister = Za;
    k.Dynamics.Contacts.b2ContactResult = $a;
    k.Dynamics.Contacts.b2ContactSolver = sa;
    k.Dynamics.Contacts.b2EdgeAndCircleContact = ab;
    k.Dynamics.Contacts.b2NullContact = ta;
    k.Dynamics.Contacts.b2PolyAndCircleContact = bb;
    k.Dynamics.Contacts.b2PolyAndEdgeContact = cb;
    k.Dynamics.Contacts.b2PolygonContact = db;
    k.Dynamics.Contacts.b2PositionSolverManifold = ua;
    k.Dynamics.Controllers.b2BuoyancyController = eb;
    k.Dynamics.Controllers.b2ConstantAccelController = fb;
    k.Dynamics.Controllers.b2ConstantForceController = gb;
    k.Dynamics.Controllers.b2Controller = hb;
    k.Dynamics.Controllers.b2ControllerEdge = ib;
    k.Dynamics.Controllers.b2GravityController = jb;
    k.Dynamics.Controllers.b2TensorDampingController = kb;
    k.Dynamics.Joints.b2DistanceJoint = va;
    k.Dynamics.Joints.b2DistanceJointDef = wa;
    k.Dynamics.Joints.b2FrictionJoint = xa;
    k.Dynamics.Joints.b2FrictionJointDef = ya;
    k.Dynamics.Joints.b2GearJoint = za;
    k.Dynamics.Joints.b2GearJointDef = Aa;
    k.Dynamics.Joints.b2Jacobian = lb;
    k.Dynamics.Joints.b2Joint = Ba;
    k.Dynamics.Joints.b2JointDef = Ca;
    k.Dynamics.Joints.b2JointEdge = mb;
    k.Dynamics.Joints.b2LineJoint = Da;
    k.Dynamics.Joints.b2LineJointDef = Ea;
    k.Dynamics.Joints.b2MouseJoint = Fa;
    k.Dynamics.Joints.b2MouseJointDef = Ga;
    k.Dynamics.Joints.b2PrismaticJoint = Ha;
    k.Dynamics.Joints.b2PrismaticJointDef = Ia;
    k.Dynamics.Joints.b2PulleyJoint = Ja;
    k.Dynamics.Joints.b2PulleyJointDef = Ka;
    k.Dynamics.Joints.b2RevoluteJoint = La;
    k.Dynamics.Joints.b2RevoluteJointDef = Ma;
    k.Dynamics.Joints.b2WeldJoint = Na;
    k.Dynamics.Joints.b2WeldJointDef = Oa;
  })();
  k.postDefs = [];
  (function () {
    var a = k.Collision.Shapes.b2CircleShape,
      b = k.Collision.Shapes.b2PolygonShape,
      n = k.Collision.Shapes.b2Shape,
      m = k.Common.b2Settings,
      p = k.Common.Math.b2Math,
      g = k.Common.Math.b2Sweep,
      y = k.Common.Math.b2Transform,
      h = k.Common.Math.b2Vec2,
      w = k.Collision.b2AABB,
      O = k.Collision.b2Bound,
      L = k.Collision.b2BoundValues,
      z = k.Collision.b2Collision,
      B = k.Collision.b2ContactID,
      x = k.Collision.b2ContactPoint,
      S = k.Collision.b2Distance,
      T = k.Collision.b2DistanceInput,
      d = k.Collision.b2DistanceOutput,
      P = k.Collision.b2DistanceProxy,
      G = k.Collision.b2DynamicTree,
      J = k.Collision.b2DynamicTreeBroadPhase,
      H = k.Collision.b2DynamicTreeNode,
      Q = k.Collision.b2DynamicTreePair,
      C = k.Collision.b2Manifold,
      V = k.Collision.b2ManifoldPoint,
      I = k.Collision.b2Point,
      M = k.Collision.b2RayCastInput,
      W = k.Collision.b2RayCastOutput,
      R = k.Collision.b2Segment,
      e = k.Collision.b2SeparationFunction,
      r = k.Collision.b2Simplex,
      F = k.Collision.b2SimplexCache,
      f = k.Collision.b2SimplexVertex,
      v = k.Collision.b2TimeOfImpact,
      A = k.Collision.b2TOIInput,
      K = k.Collision.b2WorldManifold,
      c = k.Collision.ClipVertex,
      l = k.Collision.Features,
      u = k.Collision.IBroadPhase;
    w.b2AABB = function () {
      this.lowerBound = new h();
      this.upperBound = new h();
    };
    w.prototype.IsValid = function () {
      var c = this.upperBound.y - this.lowerBound.y;
      return 0 <= this.upperBound.x - this.lowerBound.x && 0 <= c && this.lowerBound.IsValid() && this.upperBound.IsValid();
    };
    w.prototype.GetCenter = function () {
      return new h((this.lowerBound.x + this.upperBound.x) / 2, (this.lowerBound.y + this.upperBound.y) / 2);
    };
    w.prototype.GetExtents = function () {
      return new h((this.upperBound.x - this.lowerBound.x) / 2, (this.upperBound.y - this.lowerBound.y) / 2);
    };
    w.prototype.Contains = function (c) {
      return this.lowerBound.x <= c.lowerBound.x && this.lowerBound.y <= c.lowerBound.y && c.upperBound.x <= this.upperBound.x && c.upperBound.y <= this.upperBound.y;
    };
    w.prototype.RayCast = function (c, l) {
      var q = -Number.MAX_VALUE,
        e = Number.MAX_VALUE,
        t = l.p1.x,
        r = l.p1.y,
        u = l.p2.x - l.p1.x;
      l = l.p2.y - l.p1.y;
      var f = Math.abs(l),
        d = c.normal;
      if (Math.abs(u) < Number.MIN_VALUE) {
        if (t < this.lowerBound.x || this.upperBound.x < t) return !1;
      } else {
        var v = 1 / u;
        u = (this.lowerBound.x - t) * v;
        t = (this.upperBound.x - t) * v;
        v = -1;
        u > t && (v = u, u = t, t = v, v = 1);
        u > q && (d.x = v, d.y = 0, q = u);
        e = Math.min(e, t);
        if (q > e) return !1;
      }
      if (f < Number.MIN_VALUE) {
        if (r < this.lowerBound.y || this.upperBound.y < r) return !1;
      } else if (v = 1 / l, u = (this.lowerBound.y - r) * v, t = (this.upperBound.y - r) * v, v = -1, u > t && (v = u, u = t, t = v, v = 1), u > q && (d.y = v, d.x = 0, q = u), e = Math.min(e, t), q > e) return !1;
      c.fraction = q;
      return !0;
    };
    w.prototype.TestOverlap = function (c) {
      var q = c.lowerBound.y - this.upperBound.y,
        l = this.lowerBound.y - c.upperBound.y;
      return 0 < c.lowerBound.x - this.upperBound.x || 0 < q || 0 < this.lowerBound.x - c.upperBound.x || 0 < l ? !1 : !0;
    };
    w.Combine = function (c, l) {
      var q = new w();
      q.Combine(c, l);
      return q;
    };
    w.prototype.Combine = function (c, l) {
      this.lowerBound.x = Math.min(c.lowerBound.x, l.lowerBound.x);
      this.lowerBound.y = Math.min(c.lowerBound.y, l.lowerBound.y);
      this.upperBound.x = Math.max(c.upperBound.x, l.upperBound.x);
      this.upperBound.y = Math.max(c.upperBound.y, l.upperBound.y);
    };
    O.b2Bound = function () {};
    O.prototype.IsLower = function () {
      return 0 == (this.value & 1);
    };
    O.prototype.IsUpper = function () {
      return 1 == (this.value & 1);
    };
    O.prototype.Swap = function (c) {
      var q = this.value,
        l = this.proxy,
        e = this.stabbingCount;
      this.value = c.value;
      this.proxy = c.proxy;
      this.stabbingCount = c.stabbingCount;
      c.value = q;
      c.proxy = l;
      c.stabbingCount = e;
    };
    L.b2BoundValues = function () {};
    L.prototype.b2BoundValues = function () {
      this.lowerValues = new N();
      this.lowerValues[0] = 0;
      this.lowerValues[1] = 0;
      this.upperValues = new N();
      this.upperValues[0] = 0;
      this.upperValues[1] = 0;
    };
    z.b2Collision = function () {};
    z.ClipSegmentToLine = function (c, l, e, u) {
      void 0 === u && (u = 0);
      var q = 0;
      var t = l[0];
      var r = t.v;
      t = l[1];
      var E = t.v,
        f = e.x * r.x + e.y * r.y - u;
      t = e.x * E.x + e.y * E.y - u;
      0 >= f && c[q++].Set(l[0]);
      0 >= t && c[q++].Set(l[1]);
      0 > f * t && (e = f / (f - t), t = c[q], t = t.v, t.x = r.x + e * (E.x - r.x), t.y = r.y + e * (E.y - r.y), t = c[q], t.id = (0 < f ? l[0] : l[1]).id, ++q);
      return q;
    };
    z.EdgeSeparation = function (c, l, e, r, u) {
      void 0 === e && (e = 0);
      parseInt(c.m_vertexCount);
      var q = c.m_vertices,
        t = c.m_normals;
      c = parseInt(r.m_vertexCount);
      r = r.m_vertices;
      var E = l.R;
      var f = t[e];
      t = E.col1.x * f.x + E.col2.x * f.y;
      var v = E.col1.y * f.x + E.col2.y * f.y;
      E = u.R;
      var d = E.col1.x * t + E.col1.y * v;
      E = E.col2.x * t + E.col2.y * v;
      for (var a = 0, A = Number.MAX_VALUE, h = 0; h < c; ++h) f = r[h], f = f.x * d + f.y * E, f < A && (A = f, a = h);
      f = q[e];
      E = l.R;
      e = l.position.x + (E.col1.x * f.x + E.col2.x * f.y);
      l = l.position.y + (E.col1.y * f.x + E.col2.y * f.y);
      f = r[a];
      E = u.R;
      return (u.position.x + (E.col1.x * f.x + E.col2.x * f.y) - e) * t + (u.position.y + (E.col1.y * f.x + E.col2.y * f.y) - l) * v;
    };
    z.FindMaxSeparation = function (c, l, e, r, u) {
      var q = parseInt(l.m_vertexCount),
        t = l.m_normals;
      var E = u.R;
      var f = r.m_centroid;
      var v = u.position.x + (E.col1.x * f.x + E.col2.x * f.y),
        d = u.position.y + (E.col1.y * f.x + E.col2.y * f.y);
      E = e.R;
      f = l.m_centroid;
      v -= e.position.x + (E.col1.x * f.x + E.col2.x * f.y);
      d -= e.position.y + (E.col1.y * f.x + E.col2.y * f.y);
      E = v * e.R.col1.x + d * e.R.col1.y;
      d = v * e.R.col2.x + d * e.R.col2.y;
      v = 0;
      for (var a = -Number.MAX_VALUE, A = 0; A < q; ++A) f = t[A], f = f.x * E + f.y * d, f > a && (a = f, v = A);
      t = z.EdgeSeparation(l, e, v, r, u);
      a = parseInt(0 <= v - 1 ? v - 1 : q - 1);
      E = z.EdgeSeparation(l, e, a, r, u);
      A = parseInt(v + 1 < q ? v + 1 : 0);
      d = z.EdgeSeparation(l, e, A, r, u);
      if (E > t && E > d) f = -1;else if (d > t) f = 1, a = A, E = d;else return c[0] = v, t;
      for (;;) if (v = -1 == f ? 0 <= a - 1 ? a - 1 : q - 1 : a + 1 < q ? a + 1 : 0, t = z.EdgeSeparation(l, e, v, r, u), t > E) a = v, E = t;else break;
      c[0] = a;
      return E;
    };
    z.FindIncidentEdge = function (c, l, e, u, r, f) {
      void 0 === u && (u = 0);
      parseInt(l.m_vertexCount);
      var q = l.m_normals,
        t = parseInt(r.m_vertexCount);
      l = r.m_vertices;
      r = r.m_normals;
      var E = e.R;
      e = q[u];
      q = E.col1.x * e.x + E.col2.x * e.y;
      var v = E.col1.y * e.x + E.col2.y * e.y;
      E = f.R;
      e = E.col1.x * q + E.col1.y * v;
      v = E.col2.x * q + E.col2.y * v;
      q = e;
      E = 0;
      for (var d = Number.MAX_VALUE, a = 0; a < t; ++a) e = r[a], e = q * e.x + v * e.y, e < d && (d = e, E = a);
      r = parseInt(E);
      q = parseInt(r + 1 < t ? r + 1 : 0);
      t = c[0];
      e = l[r];
      E = f.R;
      t.v.x = f.position.x + (E.col1.x * e.x + E.col2.x * e.y);
      t.v.y = f.position.y + (E.col1.y * e.x + E.col2.y * e.y);
      t.id.features.referenceEdge = u;
      t.id.features.incidentEdge = r;
      t.id.features.incidentVertex = 0;
      t = c[1];
      e = l[q];
      E = f.R;
      t.v.x = f.position.x + (E.col1.x * e.x + E.col2.x * e.y);
      t.v.y = f.position.y + (E.col1.y * e.x + E.col2.y * e.y);
      t.id.features.referenceEdge = u;
      t.id.features.incidentEdge = q;
      t.id.features.incidentVertex = 1;
    };
    z.MakeClipPointVector = function () {
      var q = new D(2);
      q[0] = new c();
      q[1] = new c();
      return q;
    };
    z.CollidePolygons = function (c, e, l, r, u) {
      c.m_pointCount = 0;
      var q = e.m_radius + r.m_radius;
      z.s_edgeAO[0] = 0;
      var t = z.FindMaxSeparation(z.s_edgeAO, e, l, r, u);
      var f = z.s_edgeAO[0];
      if (!(t > q)) {
        z.s_edgeBO[0] = 0;
        var E = z.FindMaxSeparation(z.s_edgeBO, r, u, e, l);
        var v = z.s_edgeBO[0];
        if (!(E > q)) {
          E > .98 * t + .001 ? (t = r, r = e, e = u, u = v, c.m_type = C.e_faceB, f = 1) : (t = e, e = l, l = u, u = f, c.m_type = C.e_faceA, f = 0);
          v = z.s_incidentEdge;
          z.FindIncidentEdge(v, t, e, u, r, l);
          E = parseInt(t.m_vertexCount);
          t = t.m_vertices;
          r = t[u];
          var d = u + 1 < E ? t[parseInt(u + 1)] : t[0];
          t = z.s_localTangent;
          t.Set(d.x - r.x, d.y - r.y);
          t.Normalize();
          E = z.s_localNormal;
          E.x = t.y;
          E.y = -t.x;
          var a = z.s_planePoint;
          a.Set(.5 * (r.x + d.x), .5 * (r.y + d.y));
          var A = z.s_tangent;
          u = e.R;
          A.x = u.col1.x * t.x + u.col2.x * t.y;
          A.y = u.col1.y * t.x + u.col2.y * t.y;
          var h = z.s_tangent2;
          h.x = -A.x;
          h.y = -A.y;
          t = z.s_normal;
          t.x = A.y;
          t.y = -A.x;
          var F = z.s_v11,
            K = z.s_v12;
          F.x = e.position.x + (u.col1.x * r.x + u.col2.x * r.y);
          F.y = e.position.y + (u.col1.y * r.x + u.col2.y * r.y);
          K.x = e.position.x + (u.col1.x * d.x + u.col2.x * d.y);
          K.y = e.position.y + (u.col1.y * d.x + u.col2.y * d.y);
          e = t.x * F.x + t.y * F.y;
          u = A.x * K.x + A.y * K.y + q;
          d = z.s_clipPoints1;
          r = z.s_clipPoints2;
          v = z.ClipSegmentToLine(d, v, h, -A.x * F.x - A.y * F.y + q);
          if (!(2 > v || (v = z.ClipSegmentToLine(r, d, A, u), 2 > v))) {
            c.m_localPlaneNormal.SetV(E);
            c.m_localPoint.SetV(a);
            for (a = E = 0; a < m.b2_maxManifoldPoints; ++a) v = r[a], t.x * v.v.x + t.y * v.v.y - e <= q && (A = c.m_points[E], u = l.R, h = v.v.x - l.position.x, F = v.v.y - l.position.y, A.m_localPoint.x = h * u.col1.x + F * u.col1.y, A.m_localPoint.y = h * u.col2.x + F * u.col2.y, A.m_id.Set(v.id), A.m_id.features.flip = f, ++E);
            c.m_pointCount = E;
          }
        }
      }
    };
    z.CollideCircles = function (c, e, l, u, r) {
      c.m_pointCount = 0;
      var q = l.R;
      var t = e.m_p;
      var f = l.position.x + (q.col1.x * t.x + q.col2.x * t.y);
      l = l.position.y + (q.col1.y * t.x + q.col2.y * t.y);
      q = r.R;
      t = u.m_p;
      f = r.position.x + (q.col1.x * t.x + q.col2.x * t.y) - f;
      r = r.position.y + (q.col1.y * t.x + q.col2.y * t.y) - l;
      q = e.m_radius + u.m_radius;
      f * f + r * r > q * q || (c.m_type = C.e_circles, c.m_localPoint.SetV(e.m_p), c.m_localPlaneNormal.SetZero(), c.m_pointCount = 1, c.m_points[0].m_localPoint.SetV(u.m_p), c.m_points[0].m_id.key = 0);
    };
    z.CollidePolygonAndCircle = function (c, e, l, u, r) {
      c.m_pointCount = 0;
      var q = r.R;
      var t = u.m_p;
      var f = r.position.y + (q.col1.y * t.x + q.col2.y * t.y);
      var E = r.position.x + (q.col1.x * t.x + q.col2.x * t.y) - l.position.x;
      var v = f - l.position.y;
      q = l.R;
      l = E * q.col1.x + v * q.col1.y;
      q = E * q.col2.x + v * q.col2.y;
      var d = 0;
      r = -Number.MAX_VALUE;
      f = e.m_radius + u.m_radius;
      var a = parseInt(e.m_vertexCount),
        A = e.m_vertices;
      e = e.m_normals;
      for (var h = 0; h < a; ++h) {
        t = A[h];
        E = l - t.x;
        v = q - t.y;
        t = e[h];
        t = t.x * E + t.y * v;
        if (t > f) return;
        t > r && (r = t, d = h);
      }
      t = parseInt(d);
      v = parseInt(t + 1 < a ? t + 1 : 0);
      E = A[t];
      A = A[v];
      if (r < Number.MIN_VALUE) c.m_pointCount = 1, c.m_type = C.e_faceA, c.m_localPlaneNormal.SetV(e[d]), c.m_localPoint.x = .5 * (E.x + A.x), c.m_localPoint.y = .5 * (E.y + A.y);else if (r = (l - A.x) * (E.x - A.x) + (q - A.y) * (E.y - A.y), 0 >= (l - E.x) * (A.x - E.x) + (q - E.y) * (A.y - E.y)) {
        if ((l - E.x) * (l - E.x) + (q - E.y) * (q - E.y) > f * f) return;
        c.m_pointCount = 1;
        c.m_type = C.e_faceA;
        c.m_localPlaneNormal.x = l - E.x;
        c.m_localPlaneNormal.y = q - E.y;
        c.m_localPlaneNormal.Normalize();
        c.m_localPoint.SetV(E);
      } else if (0 >= r) {
        if ((l - A.x) * (l - A.x) + (q - A.y) * (q - A.y) > f * f) return;
        c.m_pointCount = 1;
        c.m_type = C.e_faceA;
        c.m_localPlaneNormal.x = l - A.x;
        c.m_localPlaneNormal.y = q - A.y;
        c.m_localPlaneNormal.Normalize();
        c.m_localPoint.SetV(A);
      } else {
        d = .5 * (E.x + A.x);
        A = .5 * (E.y + A.y);
        r = (l - d) * e[t].x + (q - A) * e[t].y;
        if (r > f) return;
        c.m_pointCount = 1;
        c.m_type = C.e_faceA;
        c.m_localPlaneNormal.x = e[t].x;
        c.m_localPlaneNormal.y = e[t].y;
        c.m_localPlaneNormal.Normalize();
        c.m_localPoint.Set(d, A);
      }
      c.m_points[0].m_localPoint.SetV(u.m_p);
      c.m_points[0].m_id.key = 0;
    };
    z.TestOverlap = function (c, e) {
      var q = e.lowerBound,
        l = c.upperBound,
        t = q.x - l.x,
        r = q.y - l.y;
      q = c.lowerBound;
      l = e.upperBound;
      c = q.y - l.y;
      return 0 < t || 0 < r || 0 < q.x - l.x || 0 < c ? !1 : !0;
    };
    k.postDefs.push(function () {
      k.Collision.b2Collision.s_incidentEdge = z.MakeClipPointVector();
      k.Collision.b2Collision.s_clipPoints1 = z.MakeClipPointVector();
      k.Collision.b2Collision.s_clipPoints2 = z.MakeClipPointVector();
      k.Collision.b2Collision.s_edgeAO = new N(1);
      k.Collision.b2Collision.s_edgeBO = new N(1);
      k.Collision.b2Collision.s_localTangent = new h();
      k.Collision.b2Collision.s_localNormal = new h();
      k.Collision.b2Collision.s_planePoint = new h();
      k.Collision.b2Collision.s_normal = new h();
      k.Collision.b2Collision.s_tangent = new h();
      k.Collision.b2Collision.s_tangent2 = new h();
      k.Collision.b2Collision.s_v11 = new h();
      k.Collision.b2Collision.s_v12 = new h();
      k.Collision.b2Collision.b2CollidePolyTempVec = new h();
      k.Collision.b2Collision.b2_nullFeature = 255;
    });
    B.b2ContactID = function () {
      this.features = new l();
    };
    B.prototype.b2ContactID = function () {
      this.features._m_id = this;
    };
    B.prototype.Set = function (c) {
      this.key = c._key;
    };
    B.prototype.Copy = function () {
      var c = new B();
      c.key = this.key;
      return c;
    };
    Object.defineProperty(B.prototype, "key", {
      enumerable: !1,
      configurable: !0,
      get: function () {
        return this._key;
      }
    });
    Object.defineProperty(B.prototype, "key", {
      enumerable: !1,
      configurable: !0,
      set: function (c) {
        void 0 === c && (c = 0);
        this._key = c;
        this.features._referenceEdge = this._key & 255;
        this.features._incidentEdge = (this._key & 65280) >> 8 & 255;
        this.features._incidentVertex = (this._key & 16711680) >> 16 & 255;
        this.features._flip = (this._key & 4278190080) >> 24 & 255;
      }
    });
    x.b2ContactPoint = function () {
      this.position = new h();
      this.velocity = new h();
      this.normal = new h();
      this.id = new B();
    };
    S.b2Distance = function () {};
    S.Distance = function (c, e, l) {
      ++S.b2_gjkCalls;
      var q = l.proxyA,
        t = l.proxyB,
        r = l.transformA,
        u = l.transformB,
        f = S.s_simplex;
      f.ReadCache(e, q, r, t, u);
      var E = f.m_vertices,
        v = S.s_saveA,
        d = S.s_saveB;
      f.GetClosestPoint().LengthSquared();
      for (var a, A, F = 0; 20 > F;) {
        var K = f.m_count;
        for (a = 0; a < K; a++) v[a] = E[a].indexA, d[a] = E[a].indexB;
        switch (f.m_count) {
          case 1:
            break;
          case 2:
            f.Solve2();
            break;
          case 3:
            f.Solve3();
            break;
          default:
            m.b2Assert(!1);
        }
        if (3 == f.m_count) break;
        A = f.GetClosestPoint();
        A.LengthSquared();
        a = f.GetSearchDirection();
        if (a.LengthSquared() < Number.MIN_VALUE * Number.MIN_VALUE) break;
        A = E[f.m_count];
        A.indexA = q.GetSupport(p.MulTMV(r.R, a.GetNegative()));
        A.wA = p.MulX(r, q.GetVertex(A.indexA));
        A.indexB = t.GetSupport(p.MulTMV(u.R, a));
        A.wB = p.MulX(u, t.GetVertex(A.indexB));
        A.w = p.SubtractVV(A.wB, A.wA);
        ++F;
        ++S.b2_gjkIters;
        var b = !1;
        for (a = 0; a < K; a++) if (A.indexA == v[a] && A.indexB == d[a]) {
          b = !0;
          break;
        }
        if (b) break;
        ++f.m_count;
      }
      S.b2_gjkMaxIters = p.Max(S.b2_gjkMaxIters, F);
      f.GetWitnessPoints(c.pointA, c.pointB);
      c.distance = p.SubtractVV(c.pointA, c.pointB).Length();
      c.iterations = F;
      f.WriteCache(e);
      l.useRadii && (e = q.m_radius, t = t.m_radius, c.distance > e + t && c.distance > Number.MIN_VALUE ? (c.distance -= e + t, l = p.SubtractVV(c.pointB, c.pointA), l.Normalize(), c.pointA.x += e * l.x, c.pointA.y += e * l.y, c.pointB.x -= t * l.x, c.pointB.y -= t * l.y) : (A = new h(), A.x = .5 * (c.pointA.x + c.pointB.x), A.y = .5 * (c.pointA.y + c.pointB.y), c.pointA.x = c.pointB.x = A.x, c.pointA.y = c.pointB.y = A.y, c.distance = 0));
    };
    k.postDefs.push(function () {
      k.Collision.b2Distance.s_simplex = new r();
      k.Collision.b2Distance.s_saveA = new N(3);
      k.Collision.b2Distance.s_saveB = new N(3);
    });
    T.b2DistanceInput = function () {};
    d.b2DistanceOutput = function () {
      this.pointA = new h();
      this.pointB = new h();
    };
    P.b2DistanceProxy = function () {};
    P.prototype.Set = function (c) {
      switch (c.GetType()) {
        case n.e_circleShape:
          c = c instanceof a ? c : null;
          this.m_vertices = new D(1, !0);
          this.m_vertices[0] = c.m_p;
          this.m_count = 1;
          this.m_radius = c.m_radius;
          break;
        case n.e_polygonShape:
          c = c instanceof b ? c : null;
          this.m_vertices = c.m_vertices;
          this.m_count = c.m_vertexCount;
          this.m_radius = c.m_radius;
          break;
        default:
          m.b2Assert(!1);
      }
    };
    P.prototype.GetSupport = function (c) {
      for (var l = 0, e = this.m_vertices[0].x * c.x + this.m_vertices[0].y * c.y, q = 1; q < this.m_count; ++q) {
        var r = this.m_vertices[q].x * c.x + this.m_vertices[q].y * c.y;
        r > e && (l = q, e = r);
      }
      return l;
    };
    P.prototype.GetSupportVertex = function (c) {
      for (var l = 0, e = this.m_vertices[0].x * c.x + this.m_vertices[0].y * c.y, q = 1; q < this.m_count; ++q) {
        var r = this.m_vertices[q].x * c.x + this.m_vertices[q].y * c.y;
        r > e && (l = q, e = r);
      }
      return this.m_vertices[l];
    };
    P.prototype.GetVertexCount = function () {
      return this.m_count;
    };
    P.prototype.GetVertex = function (c) {
      void 0 === c && (c = 0);
      m.b2Assert(0 <= c && c < this.m_count);
      return this.m_vertices[c];
    };
    G.b2DynamicTree = function () {};
    G.prototype.b2DynamicTree = function () {
      this.m_freeList = this.m_root = null;
      this.m_insertionCount = this.m_path = 0;
    };
    G.prototype.CreateProxy = function (c, l) {
      var e = this.AllocateNode(),
        q = m.b2_aabbExtension,
        t = m.b2_aabbExtension;
      e.aabb.lowerBound.x = c.lowerBound.x - q;
      e.aabb.lowerBound.y = c.lowerBound.y - t;
      e.aabb.upperBound.x = c.upperBound.x + q;
      e.aabb.upperBound.y = c.upperBound.y + t;
      e.userData = l;
      this.InsertLeaf(e);
      return e;
    };
    G.prototype.DestroyProxy = function (c) {
      this.RemoveLeaf(c);
      this.FreeNode(c);
    };
    G.prototype.MoveProxy = function (c, e, l) {
      m.b2Assert(c.IsLeaf());
      if (c.aabb.Contains(e)) return !1;
      this.RemoveLeaf(c);
      var q = m.b2_aabbExtension + m.b2_aabbMultiplier * (0 < l.x ? l.x : -l.x);
      l = m.b2_aabbExtension + m.b2_aabbMultiplier * (0 < l.y ? l.y : -l.y);
      c.aabb.lowerBound.x = e.lowerBound.x - q;
      c.aabb.lowerBound.y = e.lowerBound.y - l;
      c.aabb.upperBound.x = e.upperBound.x + q;
      c.aabb.upperBound.y = e.upperBound.y + l;
      this.InsertLeaf(c);
      return !0;
    };
    G.prototype.Rebalance = function (c) {
      void 0 === c && (c = 0);
      if (null != this.m_root) for (var l = 0; l < c; l++) {
        for (var e = this.m_root, q = 0; 0 == e.IsLeaf();) e = this.m_path >> q & 1 ? e.child2 : e.child1, q = q + 1 & 31;
        ++this.m_path;
        this.RemoveLeaf(e);
        this.InsertLeaf(e);
      }
    };
    G.prototype.GetFatAABB = function (c) {
      return c.aabb;
    };
    G.prototype.GetUserData = function (c) {
      return c.userData;
    };
    G.prototype.Query = function (c, e) {
      if (null != this.m_root) {
        var l = new D(),
          q = 0;
        for (l[q++] = this.m_root; 0 < q;) {
          var t = l[--q];
          if (t.aabb.TestOverlap(e)) if (t.IsLeaf()) {
            if (!c(t)) break;
          } else l[q++] = t.child1, l[q++] = t.child2;
        }
      }
    };
    G.prototype.RayCast = function (c, l) {
      if (null != this.m_root) {
        var e = l.p1,
          q = l.p2,
          t = p.SubtractVV(e, q);
        t.Normalize();
        t = p.CrossFV(1, t);
        var r = p.AbsV(t),
          u = l.maxFraction,
          f = new w();
        var v = e.x + u * (q.x - e.x);
        u = e.y + u * (q.y - e.y);
        f.lowerBound.x = Math.min(e.x, v);
        f.lowerBound.y = Math.min(e.y, u);
        f.upperBound.x = Math.max(e.x, v);
        f.upperBound.y = Math.max(e.y, u);
        var d = new D(),
          a = 0;
        for (d[a++] = this.m_root; 0 < a;) if (v = d[--a], 0 != v.aabb.TestOverlap(f)) {
          u = v.aabb.GetCenter();
          var A = v.aabb.GetExtents();
          if (!(0 < Math.abs(t.x * (e.x - u.x) + t.y * (e.y - u.y)) - r.x * A.x - r.y * A.y)) if (v.IsLeaf()) {
            u = new M();
            u.p1 = l.p1;
            u.p2 = l.p2;
            u.maxFraction = l.maxFraction;
            u = c(u, v);
            if (0 == u) break;
            0 < u && (v = e.x + u * (q.x - e.x), u = e.y + u * (q.y - e.y), f.lowerBound.x = Math.min(e.x, v), f.lowerBound.y = Math.min(e.y, u), f.upperBound.x = Math.max(e.x, v), f.upperBound.y = Math.max(e.y, u));
          } else d[a++] = v.child1, d[a++] = v.child2;
        }
      }
    };
    G.prototype.AllocateNode = function () {
      if (this.m_freeList) {
        var c = this.m_freeList;
        this.m_freeList = c.parent;
        c.parent = null;
        c.child1 = null;
        c.child2 = null;
        return c;
      }
      return new H();
    };
    G.prototype.FreeNode = function (c) {
      c.parent = this.m_freeList;
      this.m_freeList = c;
    };
    G.prototype.InsertLeaf = function (c) {
      ++this.m_insertionCount;
      if (null == this.m_root) this.m_root = c, this.m_root.parent = null;else {
        var e = c.aabb.GetCenter(),
          l = this.m_root;
        if (0 == l.IsLeaf()) {
          do {
            var q = l.child1;
            l = l.child2;
            l = Math.abs((q.aabb.lowerBound.x + q.aabb.upperBound.x) / 2 - e.x) + Math.abs((q.aabb.lowerBound.y + q.aabb.upperBound.y) / 2 - e.y) < Math.abs((l.aabb.lowerBound.x + l.aabb.upperBound.x) / 2 - e.x) + Math.abs((l.aabb.lowerBound.y + l.aabb.upperBound.y) / 2 - e.y) ? q : l;
          } while (0 == l.IsLeaf());
        }
        e = l.parent;
        q = this.AllocateNode();
        q.parent = e;
        q.userData = null;
        q.aabb.Combine(c.aabb, l.aabb);
        if (e) {
          l.parent.child1 == l ? e.child1 = q : e.child2 = q;
          q.child1 = l;
          q.child2 = c;
          l.parent = q;
          c.parent = q;
          do {
            if (e.aabb.Contains(q.aabb)) break;
            e.aabb.Combine(e.child1.aabb, e.child2.aabb);
            q = e;
            e = e.parent;
          } while (e);
        } else q.child1 = l, q.child2 = c, l.parent = q, this.m_root = c.parent = q;
      }
    };
    G.prototype.RemoveLeaf = function (c) {
      if (c == this.m_root) this.m_root = null;else {
        var e = c.parent,
          l = e.parent;
        c = e.child1 == c ? e.child2 : e.child1;
        if (l) for (l.child1 == e ? l.child1 = c : l.child2 = c, c.parent = l, this.FreeNode(e); l;) {
          e = l.aabb;
          l.aabb = w.Combine(l.child1.aabb, l.child2.aabb);
          if (e.Contains(l.aabb)) break;
          l = l.parent;
        } else this.m_root = c, c.parent = null, this.FreeNode(e);
      }
    };
    J.b2DynamicTreeBroadPhase = function () {
      this.m_tree = new G();
      this.m_moveBuffer = new D();
      this.m_pairBuffer = new D();
      this.m_pairCount = 0;
    };
    J.prototype.CreateProxy = function (c, e) {
      c = this.m_tree.CreateProxy(c, e);
      ++this.m_proxyCount;
      this.BufferMove(c);
      return c;
    };
    J.prototype.DestroyProxy = function (c) {
      this.UnBufferMove(c);
      --this.m_proxyCount;
      this.m_tree.DestroyProxy(c);
    };
    J.prototype.MoveProxy = function (c, e, l) {
      this.m_tree.MoveProxy(c, e, l) && this.BufferMove(c);
    };
    J.prototype.TestOverlap = function (c, e) {
      c = this.m_tree.GetFatAABB(c);
      e = this.m_tree.GetFatAABB(e);
      return c.TestOverlap(e);
    };
    J.prototype.GetUserData = function (c) {
      return this.m_tree.GetUserData(c);
    };
    J.prototype.GetFatAABB = function (c) {
      return this.m_tree.GetFatAABB(c);
    };
    J.prototype.GetProxyCount = function () {
      return this.m_proxyCount;
    };
    J.prototype.UpdatePairs = function (c) {
      function e(c) {
        if (c == u) return !0;
        l.m_pairCount == l.m_pairBuffer.length && (l.m_pairBuffer[l.m_pairCount] = new Q());
        var e = l.m_pairBuffer[l.m_pairCount];
        e.proxyA = c < u ? c : u;
        e.proxyB = c >= u ? c : u;
        ++l.m_pairCount;
        return !0;
      }
      var l = this,
        q = l.m_pairCount = 0;
      for (q = 0; q < l.m_moveBuffer.length; ++q) {
        var u = l.m_moveBuffer[q];
        var r = l.m_tree.GetFatAABB(u);
        l.m_tree.Query(e, r);
      }
      for (q = l.m_moveBuffer.length = 0; q < l.m_pairCount;) {
        r = l.m_pairBuffer[q];
        var f = l.m_tree.GetUserData(r.proxyA),
          v = l.m_tree.GetUserData(r.proxyB);
        c(f, v);
        for (++q; q < l.m_pairCount;) {
          f = l.m_pairBuffer[q];
          if (f.proxyA != r.proxyA || f.proxyB != r.proxyB) break;
          ++q;
        }
      }
    };
    J.prototype.Query = function (c, l) {
      this.m_tree.Query(c, l);
    };
    J.prototype.RayCast = function (c, l) {
      this.m_tree.RayCast(c, l);
    };
    J.prototype.Validate = function () {};
    J.prototype.Rebalance = function (c) {
      void 0 === c && (c = 0);
      this.m_tree.Rebalance(c);
    };
    J.prototype.BufferMove = function (c) {
      this.m_moveBuffer[this.m_moveBuffer.length] = c;
    };
    J.prototype.UnBufferMove = function (c) {
      c = parseInt(this.m_moveBuffer.indexOf(c));
      this.m_moveBuffer.splice(c, 1);
    };
    J.prototype.ComparePairs = function () {
      return 0;
    };
    J.__implements = {};
    J.__implements[u] = !0;
    H.b2DynamicTreeNode = function () {
      this.aabb = new w();
    };
    H.prototype.IsLeaf = function () {
      return null == this.child1;
    };
    Q.b2DynamicTreePair = function () {};
    C.b2Manifold = function () {
      this.m_pointCount = 0;
    };
    C.prototype.b2Manifold = function () {
      this.m_points = new D(m.b2_maxManifoldPoints);
      for (var c = 0; c < m.b2_maxManifoldPoints; c++) this.m_points[c] = new V();
      this.m_localPlaneNormal = new h();
      this.m_localPoint = new h();
    };
    C.prototype.Reset = function () {
      for (var c = 0; c < m.b2_maxManifoldPoints; c++) (this.m_points[c] instanceof V ? this.m_points[c] : null).Reset();
      this.m_localPlaneNormal.SetZero();
      this.m_localPoint.SetZero();
      this.m_pointCount = this.m_type = 0;
    };
    C.prototype.Set = function (c) {
      this.m_pointCount = c.m_pointCount;
      for (var l = 0; l < m.b2_maxManifoldPoints; l++) (this.m_points[l] instanceof V ? this.m_points[l] : null).Set(c.m_points[l]);
      this.m_localPlaneNormal.SetV(c.m_localPlaneNormal);
      this.m_localPoint.SetV(c.m_localPoint);
      this.m_type = c.m_type;
    };
    C.prototype.Copy = function () {
      var c = new C();
      c.Set(this);
      return c;
    };
    k.postDefs.push(function () {
      k.Collision.b2Manifold.e_circles = 1;
      k.Collision.b2Manifold.e_faceA = 2;
      k.Collision.b2Manifold.e_faceB = 4;
    });
    V.b2ManifoldPoint = function () {
      this.m_localPoint = new h();
      this.m_id = new B();
    };
    V.prototype.b2ManifoldPoint = function () {
      this.Reset();
    };
    V.prototype.Reset = function () {
      this.m_localPoint.SetZero();
      this.m_tangentImpulse = this.m_normalImpulse = 0;
      this.m_id.key = 0;
    };
    V.prototype.Set = function (c) {
      this.m_localPoint.SetV(c.m_localPoint);
      this.m_normalImpulse = c.m_normalImpulse;
      this.m_tangentImpulse = c.m_tangentImpulse;
      this.m_id.Set(c.m_id);
    };
    I.b2Point = function () {
      this.p = new h();
    };
    I.prototype.Support = function () {
      return this.p;
    };
    I.prototype.GetFirstVertex = function () {
      return this.p;
    };
    M.b2RayCastInput = function () {
      this.p1 = new h();
      this.p2 = new h();
    };
    M.prototype.b2RayCastInput = function (c, l, e) {
      void 0 === c && (c = null);
      void 0 === l && (l = null);
      void 0 === e && (e = 1);
      c && this.p1.SetV(c);
      l && this.p2.SetV(l);
      this.maxFraction = e;
    };
    W.b2RayCastOutput = function () {
      this.normal = new h();
    };
    R.b2Segment = function () {
      this.p1 = new h();
      this.p2 = new h();
    };
    R.prototype.TestSegment = function (c, l, e, u) {
      void 0 === u && (u = 0);
      var q = e.p1,
        r = e.p2.x - q.x,
        t = e.p2.y - q.y;
      e = this.p2.y - this.p1.y;
      var f = -(this.p2.x - this.p1.x),
        v = 100 * Number.MIN_VALUE,
        d = -(r * e + t * f);
      if (d > v) {
        var a = q.x - this.p1.x,
          A = q.y - this.p1.y;
        q = a * e + A * f;
        if (0 <= q && q <= u * d && (u = -r * A + t * a, -v * d <= u && u <= d * (1 + v))) return u = Math.sqrt(e * e + f * f), c[0] = q / d, l.Set(e / u, f / u), !0;
      }
      return !1;
    };
    R.prototype.Extend = function (c) {
      this.ExtendForward(c);
      this.ExtendBackward(c);
    };
    R.prototype.ExtendForward = function (c) {
      var l = this.p2.x - this.p1.x,
        e = this.p2.y - this.p1.y;
      c = Math.min(0 < l ? (c.upperBound.x - this.p1.x) / l : 0 > l ? (c.lowerBound.x - this.p1.x) / l : Number.POSITIVE_INFINITY, 0 < e ? (c.upperBound.y - this.p1.y) / e : 0 > e ? (c.lowerBound.y - this.p1.y) / e : Number.POSITIVE_INFINITY);
      this.p2.x = this.p1.x + l * c;
      this.p2.y = this.p1.y + e * c;
    };
    R.prototype.ExtendBackward = function (c) {
      var l = -this.p2.x + this.p1.x,
        e = -this.p2.y + this.p1.y;
      c = Math.min(0 < l ? (c.upperBound.x - this.p2.x) / l : 0 > l ? (c.lowerBound.x - this.p2.x) / l : Number.POSITIVE_INFINITY, 0 < e ? (c.upperBound.y - this.p2.y) / e : 0 > e ? (c.lowerBound.y - this.p2.y) / e : Number.POSITIVE_INFINITY);
      this.p1.x = this.p2.x + l * c;
      this.p1.y = this.p2.y + e * c;
    };
    e.b2SeparationFunction = function () {
      this.m_localPoint = new h();
      this.m_axis = new h();
    };
    e.prototype.Initialize = function (c, l, u, r, f) {
      this.m_proxyA = l;
      this.m_proxyB = r;
      l = parseInt(c.count);
      m.b2Assert(0 < l && 3 > l);
      if (1 == l) {
        this.m_type = e.e_points;
        var q = this.m_proxyA.GetVertex(c.indexA[0]);
        var t = this.m_proxyB.GetVertex(c.indexB[0]);
        var v = q;
        var d = u.R;
        q = u.position.x + (d.col1.x * v.x + d.col2.x * v.y);
        u = u.position.y + (d.col1.y * v.x + d.col2.y * v.y);
        v = t;
        d = f.R;
        t = f.position.x + (d.col1.x * v.x + d.col2.x * v.y);
        f = f.position.y + (d.col1.y * v.x + d.col2.y * v.y);
        this.m_axis.x = t - q;
        this.m_axis.y = f - u;
        this.m_axis.Normalize();
      } else if (c.indexB[0] == c.indexB[1]) this.m_type = e.e_faceA, l = this.m_proxyA.GetVertex(c.indexA[0]), r = this.m_proxyA.GetVertex(c.indexA[1]), t = this.m_proxyB.GetVertex(c.indexB[0]), this.m_localPoint.x = .5 * (l.x + r.x), this.m_localPoint.y = .5 * (l.y + r.y), this.m_axis = p.CrossVF(p.SubtractVV(r, l), 1), this.m_axis.Normalize(), v = this.m_axis, d = u.R, l = d.col1.x * v.x + d.col2.x * v.y, r = d.col1.y * v.x + d.col2.y * v.y, v = this.m_localPoint, d = u.R, q = u.position.x + (d.col1.x * v.x + d.col2.x * v.y), u = u.position.y + (d.col1.y * v.x + d.col2.y * v.y), v = t, d = f.R, t = f.position.x + (d.col1.x * v.x + d.col2.x * v.y), f = f.position.y + (d.col1.y * v.x + d.col2.y * v.y), 0 > (t - q) * l + (f - u) * r && this.m_axis.NegativeSelf();else if (c.indexA[0] == c.indexA[0]) this.m_type = e.e_faceB, d = this.m_proxyB.GetVertex(c.indexB[0]), v = this.m_proxyB.GetVertex(c.indexB[1]), q = this.m_proxyA.GetVertex(c.indexA[0]), this.m_localPoint.x = .5 * (d.x + v.x), this.m_localPoint.y = .5 * (d.y + v.y), this.m_axis = p.CrossVF(p.SubtractVV(v, d), 1), this.m_axis.Normalize(), v = this.m_axis, d = f.R, l = d.col1.x * v.x + d.col2.x * v.y, r = d.col1.y * v.x + d.col2.y * v.y, v = this.m_localPoint, d = f.R, t = f.position.x + (d.col1.x * v.x + d.col2.x * v.y), f = f.position.y + (d.col1.y * v.x + d.col2.y * v.y), v = q, d = u.R, q = u.position.x + (d.col1.x * v.x + d.col2.x * v.y), u = u.position.y + (d.col1.y * v.x + d.col2.y * v.y), 0 > (q - t) * l + (u - f) * r && this.m_axis.NegativeSelf();else {
        l = this.m_proxyA.GetVertex(c.indexA[0]);
        r = this.m_proxyA.GetVertex(c.indexA[1]);
        d = this.m_proxyB.GetVertex(c.indexB[0]);
        v = this.m_proxyB.GetVertex(c.indexB[1]);
        p.MulX(u, q);
        q = p.MulMV(u.R, p.SubtractVV(r, l));
        p.MulX(f, t);
        c = p.MulMV(f.R, p.SubtractVV(v, d));
        f = q.x * q.x + q.y * q.y;
        t = c.x * c.x + c.y * c.y;
        var a = p.SubtractVV(c, q);
        u = q.x * a.x + q.y * a.y;
        a = c.x * a.x + c.y * a.y;
        q = q.x * c.x + q.y * c.y;
        var A = f * t - q * q;
        c = 0;
        0 != A && (c = p.Clamp((q * a - u * t) / A, 0, 1));
        0 > (q * c + a) / t && (c = p.Clamp((q - u) / f, 0, 1));
        q = new h();
        q.x = l.x + c * (r.x - l.x);
        q.y = l.y + c * (r.y - l.y);
        t = new h();
        t.x = d.x + c * (v.x - d.x);
        t.y = d.y + c * (v.y - d.y);
        0 == c || 1 == c ? (this.m_type = e.e_faceB, this.m_axis = p.CrossVF(p.SubtractVV(v, d), 1), this.m_axis.Normalize(), this.m_localPoint = t) : (this.m_type = e.e_faceA, this.m_axis = p.CrossVF(p.SubtractVV(r, l), 1), this.m_localPoint = q);
        0 > c && this.m_axis.NegativeSelf();
      }
    };
    e.prototype.Evaluate = function (c, l) {
      var q;
      switch (this.m_type) {
        case e.e_points:
          var u = p.MulTMV(c.R, this.m_axis);
          var r = p.MulTMV(l.R, this.m_axis.GetNegative());
          u = this.m_proxyA.GetSupportVertex(u);
          r = this.m_proxyB.GetSupportVertex(r);
          c = p.MulX(c, u);
          l = p.MulX(l, r);
          return q = (l.x - c.x) * this.m_axis.x + (l.y - c.y) * this.m_axis.y;
        case e.e_faceA:
          return q = p.MulMV(c.R, this.m_axis), c = p.MulX(c, this.m_localPoint), r = p.MulTMV(l.R, q.GetNegative()), r = this.m_proxyB.GetSupportVertex(r), l = p.MulX(l, r), q = (l.x - c.x) * q.x + (l.y - c.y) * q.y;
        case e.e_faceB:
          return q = p.MulMV(l.R, this.m_axis), l = p.MulX(l, this.m_localPoint), u = p.MulTMV(c.R, q.GetNegative()), u = this.m_proxyA.GetSupportVertex(u), c = p.MulX(c, u), q = (c.x - l.x) * q.x + (c.y - l.y) * q.y;
        default:
          return m.b2Assert(!1), 0;
      }
    };
    k.postDefs.push(function () {
      k.Collision.b2SeparationFunction.e_points = 1;
      k.Collision.b2SeparationFunction.e_faceA = 2;
      k.Collision.b2SeparationFunction.e_faceB = 4;
    });
    r.b2Simplex = function () {
      this.m_v1 = new f();
      this.m_v2 = new f();
      this.m_v3 = new f();
      this.m_vertices = new D(3);
    };
    r.prototype.b2Simplex = function () {
      this.m_vertices[0] = this.m_v1;
      this.m_vertices[1] = this.m_v2;
      this.m_vertices[2] = this.m_v3;
    };
    r.prototype.ReadCache = function (c, l, e, u, r) {
      m.b2Assert(0 <= c.count && 3 >= c.count);
      this.m_count = c.count;
      for (var q = this.m_vertices, f = 0; f < this.m_count; f++) {
        var t = q[f];
        t.indexA = c.indexA[f];
        t.indexB = c.indexB[f];
        var v = l.GetVertex(t.indexA);
        var d = u.GetVertex(t.indexB);
        t.wA = p.MulX(e, v);
        t.wB = p.MulX(r, d);
        t.w = p.SubtractVV(t.wB, t.wA);
        t.a = 0;
      }
      1 < this.m_count && (c = c.metric, v = this.GetMetric(), v < .5 * c || 2 * c < v || v < Number.MIN_VALUE) && (this.m_count = 0);
      0 == this.m_count && (t = q[0], t.indexA = 0, t.indexB = 0, v = l.GetVertex(0), d = u.GetVertex(0), t.wA = p.MulX(e, v), t.wB = p.MulX(r, d), t.w = p.SubtractVV(t.wB, t.wA), this.m_count = 1);
    };
    r.prototype.WriteCache = function (c) {
      c.metric = this.GetMetric();
      c.count = k.parseUInt(this.m_count);
      for (var l = this.m_vertices, e = 0; e < this.m_count; e++) c.indexA[e] = k.parseUInt(l[e].indexA), c.indexB[e] = k.parseUInt(l[e].indexB);
    };
    r.prototype.GetSearchDirection = function () {
      switch (this.m_count) {
        case 1:
          return this.m_v1.w.GetNegative();
        case 2:
          var c = p.SubtractVV(this.m_v2.w, this.m_v1.w);
          return 0 < p.CrossVV(c, this.m_v1.w.GetNegative()) ? p.CrossFV(1, c) : p.CrossVF(c, 1);
        default:
          return m.b2Assert(!1), new h();
      }
    };
    r.prototype.GetClosestPoint = function () {
      switch (this.m_count) {
        case 0:
          return m.b2Assert(!1), new h();
        case 1:
          return this.m_v1.w;
        case 2:
          return new h(this.m_v1.a * this.m_v1.w.x + this.m_v2.a * this.m_v2.w.x, this.m_v1.a * this.m_v1.w.y + this.m_v2.a * this.m_v2.w.y);
        default:
          return m.b2Assert(!1), new h();
      }
    };
    r.prototype.GetWitnessPoints = function (c, l) {
      switch (this.m_count) {
        case 0:
          m.b2Assert(!1);
          break;
        case 1:
          c.SetV(this.m_v1.wA);
          l.SetV(this.m_v1.wB);
          break;
        case 2:
          c.x = this.m_v1.a * this.m_v1.wA.x + this.m_v2.a * this.m_v2.wA.x;
          c.y = this.m_v1.a * this.m_v1.wA.y + this.m_v2.a * this.m_v2.wA.y;
          l.x = this.m_v1.a * this.m_v1.wB.x + this.m_v2.a * this.m_v2.wB.x;
          l.y = this.m_v1.a * this.m_v1.wB.y + this.m_v2.a * this.m_v2.wB.y;
          break;
        case 3:
          l.x = c.x = this.m_v1.a * this.m_v1.wA.x + this.m_v2.a * this.m_v2.wA.x + this.m_v3.a * this.m_v3.wA.x;
          l.y = c.y = this.m_v1.a * this.m_v1.wA.y + this.m_v2.a * this.m_v2.wA.y + this.m_v3.a * this.m_v3.wA.y;
          break;
        default:
          m.b2Assert(!1);
      }
    };
    r.prototype.GetMetric = function () {
      switch (this.m_count) {
        case 0:
          return m.b2Assert(!1), 0;
        case 1:
          return 0;
        case 2:
          return p.SubtractVV(this.m_v1.w, this.m_v2.w).Length();
        case 3:
          return p.CrossVV(p.SubtractVV(this.m_v2.w, this.m_v1.w), p.SubtractVV(this.m_v3.w, this.m_v1.w));
        default:
          return m.b2Assert(!1), 0;
      }
    };
    r.prototype.Solve2 = function () {
      var c = this.m_v1.w,
        l = this.m_v2.w,
        e = p.SubtractVV(l, c);
      c = -(c.x * e.x + c.y * e.y);
      0 >= c ? this.m_count = this.m_v1.a = 1 : (l = l.x * e.x + l.y * e.y, 0 >= l ? (this.m_count = this.m_v2.a = 1, this.m_v1.Set(this.m_v2)) : (e = 1 / (l + c), this.m_v1.a = l * e, this.m_v2.a = c * e, this.m_count = 2));
    };
    r.prototype.Solve3 = function () {
      var c = this.m_v1.w,
        l = this.m_v2.w,
        e = this.m_v3.w,
        u = p.SubtractVV(l, c),
        r = p.Dot(c, u),
        f = p.Dot(l, u);
      r = -r;
      var v = p.SubtractVV(e, c),
        d = p.Dot(c, v),
        a = p.Dot(e, v);
      d = -d;
      var A = p.SubtractVV(e, l),
        h = p.Dot(l, A);
      A = p.Dot(e, A);
      h = -h;
      v = p.CrossVV(u, v);
      u = v * p.CrossVV(l, e);
      e = v * p.CrossVV(e, c);
      c = v * p.CrossVV(c, l);
      0 >= r && 0 >= d ? this.m_count = this.m_v1.a = 1 : 0 < f && 0 < r && 0 >= c ? (a = 1 / (f + r), this.m_v1.a = f * a, this.m_v2.a = r * a, this.m_count = 2) : 0 < a && 0 < d && 0 >= e ? (f = 1 / (a + d), this.m_v1.a = a * f, this.m_v3.a = d * f, this.m_count = 2, this.m_v2.Set(this.m_v3)) : 0 >= f && 0 >= h ? (this.m_count = this.m_v2.a = 1, this.m_v1.Set(this.m_v2)) : 0 >= a && 0 >= A ? (this.m_count = this.m_v3.a = 1, this.m_v1.Set(this.m_v3)) : 0 < A && 0 < h && 0 >= u ? (f = 1 / (A + h), this.m_v2.a = A * f, this.m_v3.a = h * f, this.m_count = 2, this.m_v1.Set(this.m_v3)) : (f = 1 / (u + e + c), this.m_v1.a = u * f, this.m_v2.a = e * f, this.m_v3.a = c * f, this.m_count = 3);
    };
    F.b2SimplexCache = function () {
      this.indexA = new N(3);
      this.indexB = new N(3);
    };
    f.b2SimplexVertex = function () {};
    f.prototype.Set = function (c) {
      this.wA.SetV(c.wA);
      this.wB.SetV(c.wB);
      this.w.SetV(c.w);
      this.a = c.a;
      this.indexA = c.indexA;
      this.indexB = c.indexB;
    };
    v.b2TimeOfImpact = function () {};
    v.TimeOfImpact = function (c) {
      ++v.b2_toiCalls;
      var l = c.proxyA,
        e = c.proxyB,
        u = c.sweepA,
        r = c.sweepB;
      m.b2Assert(u.t0 == r.t0);
      m.b2Assert(1 - u.t0 > Number.MIN_VALUE);
      var f = l.m_radius + e.m_radius;
      c = c.tolerance;
      var q = 0,
        d = 0,
        a = 0;
      v.s_cache.count = 0;
      for (v.s_distanceInput.useRadii = !1;;) {
        u.GetTransform(v.s_xfA, q);
        r.GetTransform(v.s_xfB, q);
        v.s_distanceInput.proxyA = l;
        v.s_distanceInput.proxyB = e;
        v.s_distanceInput.transformA = v.s_xfA;
        v.s_distanceInput.transformB = v.s_xfB;
        S.Distance(v.s_distanceOutput, v.s_cache, v.s_distanceInput);
        if (0 >= v.s_distanceOutput.distance) {
          q = 1;
          break;
        }
        v.s_fcn.Initialize(v.s_cache, l, v.s_xfA, e, v.s_xfB);
        var A = v.s_fcn.Evaluate(v.s_xfA, v.s_xfB);
        if (0 >= A) {
          q = 1;
          break;
        }
        0 == d && (a = A > f ? p.Max(f - c, .75 * f) : p.Max(A - c, .02 * f));
        if (A - a < .5 * c) {
          if (0 == d) {
            q = 1;
            break;
          }
          break;
        }
        var h = q,
          F = q,
          K = 1;
        u.GetTransform(v.s_xfA, K);
        r.GetTransform(v.s_xfB, K);
        var b = v.s_fcn.Evaluate(v.s_xfA, v.s_xfB);
        if (b >= a) {
          q = 1;
          break;
        }
        for (var g = 0;;) {
          var n = g & 1 ? F + (a - A) * (K - F) / (b - A) : .5 * (F + K);
          u.GetTransform(v.s_xfA, n);
          r.GetTransform(v.s_xfB, n);
          var w = v.s_fcn.Evaluate(v.s_xfA, v.s_xfB);
          if (p.Abs(w - a) < .025 * c) {
            h = n;
            break;
          }
          w > a ? (F = n, A = w) : (K = n, b = w);
          ++g;
          ++v.b2_toiRootIters;
          if (50 == g) break;
        }
        v.b2_toiMaxRootIters = p.Max(v.b2_toiMaxRootIters, g);
        if (h < (1 + 100 * Number.MIN_VALUE) * q) break;
        q = h;
        d++;
        ++v.b2_toiIters;
        if (1E3 == d) break;
      }
      v.b2_toiMaxIters = p.Max(v.b2_toiMaxIters, d);
      return q;
    };
    k.postDefs.push(function () {
      k.Collision.b2TimeOfImpact.b2_toiCalls = 0;
      k.Collision.b2TimeOfImpact.b2_toiIters = 0;
      k.Collision.b2TimeOfImpact.b2_toiMaxIters = 0;
      k.Collision.b2TimeOfImpact.b2_toiRootIters = 0;
      k.Collision.b2TimeOfImpact.b2_toiMaxRootIters = 0;
      k.Collision.b2TimeOfImpact.s_cache = new F();
      k.Collision.b2TimeOfImpact.s_distanceInput = new T();
      k.Collision.b2TimeOfImpact.s_xfA = new y();
      k.Collision.b2TimeOfImpact.s_xfB = new y();
      k.Collision.b2TimeOfImpact.s_fcn = new e();
      k.Collision.b2TimeOfImpact.s_distanceOutput = new d();
    });
    A.b2TOIInput = function () {
      this.proxyA = new P();
      this.proxyB = new P();
      this.sweepA = new g();
      this.sweepB = new g();
    };
    K.b2WorldManifold = function () {
      this.m_normal = new h();
    };
    K.prototype.b2WorldManifold = function () {
      this.m_points = new D(m.b2_maxManifoldPoints);
      for (var c = 0; c < m.b2_maxManifoldPoints; c++) this.m_points[c] = new h();
    };
    K.prototype.Initialize = function (c, l, e, u, r) {
      void 0 === e && (e = 0);
      void 0 === r && (r = 0);
      if (0 != c.m_pointCount) switch (c.m_type) {
        case C.e_circles:
          var f = l.R;
          var q = c.m_localPoint;
          var v = l.position.x + f.col1.x * q.x + f.col2.x * q.y;
          l = l.position.y + f.col1.y * q.x + f.col2.y * q.y;
          f = u.R;
          q = c.m_points[0].m_localPoint;
          c = u.position.x + f.col1.x * q.x + f.col2.x * q.y;
          u = u.position.y + f.col1.y * q.x + f.col2.y * q.y;
          q = c - v;
          f = u - l;
          var d = q * q + f * f;
          d > Number.MIN_VALUE * Number.MIN_VALUE ? (d = Math.sqrt(d), this.m_normal.x = q / d, this.m_normal.y = f / d) : (this.m_normal.x = 1, this.m_normal.y = 0);
          q = l + e * this.m_normal.y;
          u -= r * this.m_normal.y;
          this.m_points[0].x = .5 * (v + e * this.m_normal.x + (c - r * this.m_normal.x));
          this.m_points[0].y = .5 * (q + u);
          break;
        case C.e_faceA:
          f = l.R;
          q = c.m_localPlaneNormal;
          d = f.col1.x * q.x + f.col2.x * q.y;
          var t = f.col1.y * q.x + f.col2.y * q.y;
          f = l.R;
          q = c.m_localPoint;
          var a = l.position.x + f.col1.x * q.x + f.col2.x * q.y;
          var A = l.position.y + f.col1.y * q.x + f.col2.y * q.y;
          this.m_normal.x = d;
          this.m_normal.y = t;
          for (v = 0; v < c.m_pointCount; v++) {
            f = u.R;
            q = c.m_points[v].m_localPoint;
            var h = u.position.x + f.col1.x * q.x + f.col2.x * q.y;
            q = u.position.y + f.col1.y * q.x + f.col2.y * q.y;
            this.m_points[v].x = h + .5 * (e - (h - a) * d - (q - A) * t - r) * d;
            this.m_points[v].y = q + .5 * (e - (h - a) * d - (q - A) * t - r) * t;
          }
          break;
        case C.e_faceB:
          for (f = u.R, q = c.m_localPlaneNormal, d = f.col1.x * q.x + f.col2.x * q.y, t = f.col1.y * q.x + f.col2.y * q.y, f = u.R, q = c.m_localPoint, a = u.position.x + f.col1.x * q.x + f.col2.x * q.y, A = u.position.y + f.col1.y * q.x + f.col2.y * q.y, this.m_normal.x = -d, this.m_normal.y = -t, v = 0; v < c.m_pointCount; v++) f = l.R, q = c.m_points[v].m_localPoint, h = l.position.x + f.col1.x * q.x + f.col2.x * q.y, q = l.position.y + f.col1.y * q.x + f.col2.y * q.y, this.m_points[v].x = h + .5 * (r - (h - a) * d - (q - A) * t - e) * d, this.m_points[v].y = q + .5 * (r - (h - a) * d - (q - A) * t - e) * t;
      }
    };
    c.ClipVertex = function () {
      this.v = new h();
      this.id = new B();
    };
    c.prototype.Set = function (c) {
      this.v.SetV(c.v);
      this.id.Set(c.id);
    };
    l.Features = function () {};
    Object.defineProperty(l.prototype, "referenceEdge", {
      enumerable: !1,
      configurable: !0,
      get: function () {
        return this._referenceEdge;
      }
    });
    Object.defineProperty(l.prototype, "referenceEdge", {
      enumerable: !1,
      configurable: !0,
      set: function (c) {
        void 0 === c && (c = 0);
        this._referenceEdge = c;
        this._m_id._key = this._m_id._key & 4294967040 | this._referenceEdge & 255;
      }
    });
    Object.defineProperty(l.prototype, "incidentEdge", {
      enumerable: !1,
      configurable: !0,
      get: function () {
        return this._incidentEdge;
      }
    });
    Object.defineProperty(l.prototype, "incidentEdge", {
      enumerable: !1,
      configurable: !0,
      set: function (c) {
        void 0 === c && (c = 0);
        this._incidentEdge = c;
        this._m_id._key = this._m_id._key & 4294902015 | this._incidentEdge << 8 & 65280;
      }
    });
    Object.defineProperty(l.prototype, "incidentVertex", {
      enumerable: !1,
      configurable: !0,
      get: function () {
        return this._incidentVertex;
      }
    });
    Object.defineProperty(l.prototype, "incidentVertex", {
      enumerable: !1,
      configurable: !0,
      set: function (c) {
        void 0 === c && (c = 0);
        this._incidentVertex = c;
        this._m_id._key = this._m_id._key & 4278255615 | this._incidentVertex << 16 & 16711680;
      }
    });
    Object.defineProperty(l.prototype, "flip", {
      enumerable: !1,
      configurable: !0,
      get: function () {
        return this._flip;
      }
    });
    Object.defineProperty(l.prototype, "flip", {
      enumerable: !1,
      configurable: !0,
      set: function (c) {
        void 0 === c && (c = 0);
        this._flip = c;
        this._m_id._key = this._m_id._key & 16777215 | this._flip << 24 & 4278190080;
      }
    });
  })();
  (function () {
    var a = k.Common.b2Settings,
      b = k.Collision.Shapes.b2CircleShape,
      n = k.Collision.Shapes.b2EdgeChainDef,
      m = k.Collision.Shapes.b2EdgeShape,
      p = k.Collision.Shapes.b2MassData,
      g = k.Collision.Shapes.b2PolygonShape,
      y = k.Collision.Shapes.b2Shape,
      h = k.Common.Math.b2Mat22,
      w = k.Common.Math.b2Math,
      O = k.Common.Math.b2Transform,
      L = k.Common.Math.b2Vec2,
      z = k.Collision.b2Distance,
      B = k.Collision.b2DistanceInput,
      x = k.Collision.b2DistanceOutput,
      S = k.Collision.b2DistanceProxy,
      T = k.Collision.b2SimplexCache;
    k.inherit(b, k.Collision.Shapes.b2Shape);
    b.prototype.__super = k.Collision.Shapes.b2Shape.prototype;
    b.b2CircleShape = function () {
      k.Collision.Shapes.b2Shape.b2Shape.apply(this, arguments);
      this.m_p = new L();
    };
    b.prototype.Copy = function () {
      var d = new b();
      d.Set(this);
      return d;
    };
    b.prototype.Set = function (d) {
      this.__super.Set.call(this, d);
      k.is(d, b) && this.m_p.SetV((d instanceof b ? d : null).m_p);
    };
    b.prototype.TestPoint = function (d, a) {
      var h = d.R,
        b = d.position.x + (h.col1.x * this.m_p.x + h.col2.x * this.m_p.y);
      d = d.position.y + (h.col1.y * this.m_p.x + h.col2.y * this.m_p.y);
      b = a.x - b;
      d = a.y - d;
      return b * b + d * d <= this.m_radius * this.m_radius;
    };
    b.prototype.RayCast = function (d, a, h) {
      var b = h.R,
        m = a.p1.x - (h.position.x + (b.col1.x * this.m_p.x + b.col2.x * this.m_p.y));
      h = a.p1.y - (h.position.y + (b.col1.y * this.m_p.x + b.col2.y * this.m_p.y));
      b = a.p2.x - a.p1.x;
      var p = a.p2.y - a.p1.y,
        g = m * b + h * p,
        n = b * b + p * p,
        w = g * g - n * (m * m + h * h - this.m_radius * this.m_radius);
      if (0 > w || n < Number.MIN_VALUE) return !1;
      g = -(g + Math.sqrt(w));
      return 0 <= g && g <= a.maxFraction * n ? (g /= n, d.fraction = g, d.normal.x = m + g * b, d.normal.y = h + g * p, d.normal.Normalize(), !0) : !1;
    };
    b.prototype.ComputeAABB = function (d, a) {
      var h = a.R,
        b = a.position.x + (h.col1.x * this.m_p.x + h.col2.x * this.m_p.y);
      a = a.position.y + (h.col1.y * this.m_p.x + h.col2.y * this.m_p.y);
      d.lowerBound.Set(b - this.m_radius, a - this.m_radius);
      d.upperBound.Set(b + this.m_radius, a + this.m_radius);
    };
    b.prototype.ComputeMass = function (d, h) {
      void 0 === h && (h = 0);
      d.mass = h * a.b2_pi * this.m_radius * this.m_radius;
      d.center.SetV(this.m_p);
      d.I = d.mass * (.5 * this.m_radius * this.m_radius + (this.m_p.x * this.m_p.x + this.m_p.y * this.m_p.y));
    };
    b.prototype.ComputeSubmergedArea = function (d, a, h, b) {
      void 0 === a && (a = 0);
      h = w.MulX(h, this.m_p);
      var m = -(w.Dot(d, h) - a);
      if (m < -this.m_radius + Number.MIN_VALUE) return 0;
      if (m > this.m_radius) return b.SetV(h), Math.PI * this.m_radius * this.m_radius;
      a = this.m_radius * this.m_radius;
      var g = m * m;
      m = a * (Math.asin(m / this.m_radius) + Math.PI / 2) + m * Math.sqrt(a - g);
      a = -2 / 3 * Math.pow(a - g, 1.5) / m;
      b.x = h.x + d.x * a;
      b.y = h.y + d.y * a;
      return m;
    };
    b.prototype.GetLocalPosition = function () {
      return this.m_p;
    };
    b.prototype.SetLocalPosition = function (d) {
      this.m_p.SetV(d);
    };
    b.prototype.GetRadius = function () {
      return this.m_radius;
    };
    b.prototype.SetRadius = function (d) {
      void 0 === d && (d = 0);
      this.m_radius = d;
    };
    b.prototype.b2CircleShape = function (d) {
      void 0 === d && (d = 0);
      this.__super.b2Shape.call(this);
      this.m_type = y.e_circleShape;
      this.m_radius = d;
    };
    n.b2EdgeChainDef = function () {};
    n.prototype.b2EdgeChainDef = function () {
      this.vertexCount = 0;
      this.isALoop = !0;
      this.vertices = [];
    };
    k.inherit(m, k.Collision.Shapes.b2Shape);
    m.prototype.__super = k.Collision.Shapes.b2Shape.prototype;
    m.b2EdgeShape = function () {
      k.Collision.Shapes.b2Shape.b2Shape.apply(this, arguments);
      this.s_supportVec = new L();
      this.m_v1 = new L();
      this.m_v2 = new L();
      this.m_coreV1 = new L();
      this.m_coreV2 = new L();
      this.m_normal = new L();
      this.m_direction = new L();
      this.m_cornerDir1 = new L();
      this.m_cornerDir2 = new L();
    };
    m.prototype.TestPoint = function () {
      return !1;
    };
    m.prototype.RayCast = function (d, a, h) {
      var b = a.p2.x - a.p1.x,
        m = a.p2.y - a.p1.y;
      var g = h.R;
      var p = h.position.x + (g.col1.x * this.m_v1.x + g.col2.x * this.m_v1.y),
        n = h.position.y + (g.col1.y * this.m_v1.x + g.col2.y * this.m_v1.y),
        w = h.position.y + (g.col1.y * this.m_v2.x + g.col2.y * this.m_v2.y) - n;
      h = -(h.position.x + (g.col1.x * this.m_v2.x + g.col2.x * this.m_v2.y) - p);
      g = 100 * Number.MIN_VALUE;
      var P = -(b * w + m * h);
      if (P > g) {
        p = a.p1.x - p;
        var G = a.p1.y - n;
        n = p * w + G * h;
        if (0 <= n && n <= a.maxFraction * P && (a = -b * G + m * p, -g * P <= a && a <= P * (1 + g))) return d.fraction = n / P, a = Math.sqrt(w * w + h * h), d.normal.x = w / a, d.normal.y = h / a, !0;
      }
      return !1;
    };
    m.prototype.ComputeAABB = function (d, a) {
      var h = a.R,
        b = a.position.x + (h.col1.x * this.m_v1.x + h.col2.x * this.m_v1.y),
        m = a.position.y + (h.col1.y * this.m_v1.x + h.col2.y * this.m_v1.y),
        g = a.position.x + (h.col1.x * this.m_v2.x + h.col2.x * this.m_v2.y);
      a = a.position.y + (h.col1.y * this.m_v2.x + h.col2.y * this.m_v2.y);
      b < g ? (d.lowerBound.x = b, d.upperBound.x = g) : (d.lowerBound.x = g, d.upperBound.x = b);
      m < a ? (d.lowerBound.y = m, d.upperBound.y = a) : (d.lowerBound.y = a, d.upperBound.y = m);
    };
    m.prototype.ComputeMass = function (d) {
      d.mass = 0;
      d.center.SetV(this.m_v1);
      d.I = 0;
    };
    m.prototype.ComputeSubmergedArea = function (d, a, h, b) {
      void 0 === a && (a = 0);
      var m = new L(d.x * a, d.y * a),
        g = w.MulX(h, this.m_v1);
      h = w.MulX(h, this.m_v2);
      var p = w.Dot(d, g) - a;
      d = w.Dot(d, h) - a;
      if (0 < p) {
        if (0 < d) return 0;
        g.x = -d / (p - d) * g.x + p / (p - d) * h.x;
        g.y = -d / (p - d) * g.y + p / (p - d) * h.y;
      } else 0 < d && (h.x = -d / (p - d) * g.x + p / (p - d) * h.x, h.y = -d / (p - d) * g.y + p / (p - d) * h.y);
      b.x = (m.x + g.x + h.x) / 3;
      b.y = (m.y + g.y + h.y) / 3;
      return .5 * ((g.x - m.x) * (h.y - m.y) - (g.y - m.y) * (h.x - m.x));
    };
    m.prototype.GetLength = function () {
      return this.m_length;
    };
    m.prototype.GetVertex1 = function () {
      return this.m_v1;
    };
    m.prototype.GetVertex2 = function () {
      return this.m_v2;
    };
    m.prototype.GetCoreVertex1 = function () {
      return this.m_coreV1;
    };
    m.prototype.GetCoreVertex2 = function () {
      return this.m_coreV2;
    };
    m.prototype.GetNormalVector = function () {
      return this.m_normal;
    };
    m.prototype.GetDirectionVector = function () {
      return this.m_direction;
    };
    m.prototype.GetCorner1Vector = function () {
      return this.m_cornerDir1;
    };
    m.prototype.GetCorner2Vector = function () {
      return this.m_cornerDir2;
    };
    m.prototype.Corner1IsConvex = function () {
      return this.m_cornerConvex1;
    };
    m.prototype.Corner2IsConvex = function () {
      return this.m_cornerConvex2;
    };
    m.prototype.GetFirstVertex = function (d) {
      var a = d.R;
      return new L(d.position.x + (a.col1.x * this.m_coreV1.x + a.col2.x * this.m_coreV1.y), d.position.y + (a.col1.y * this.m_coreV1.x + a.col2.y * this.m_coreV1.y));
    };
    m.prototype.GetNextEdge = function () {
      return this.m_nextEdge;
    };
    m.prototype.GetPrevEdge = function () {
      return this.m_prevEdge;
    };
    m.prototype.Support = function (a, h, b) {
      void 0 === h && (h = 0);
      void 0 === b && (b = 0);
      var d = a.R,
        m = a.position.x + (d.col1.x * this.m_coreV1.x + d.col2.x * this.m_coreV1.y),
        g = a.position.y + (d.col1.y * this.m_coreV1.x + d.col2.y * this.m_coreV1.y),
        p = a.position.x + (d.col1.x * this.m_coreV2.x + d.col2.x * this.m_coreV2.y);
      a = a.position.y + (d.col1.y * this.m_coreV2.x + d.col2.y * this.m_coreV2.y);
      m * h + g * b > p * h + a * b ? (this.s_supportVec.x = m, this.s_supportVec.y = g) : (this.s_supportVec.x = p, this.s_supportVec.y = a);
      return this.s_supportVec;
    };
    m.prototype.b2EdgeShape = function (d, h) {
      this.__super.b2Shape.call(this);
      this.m_type = y.e_edgeShape;
      this.m_nextEdge = this.m_prevEdge = null;
      this.m_v1 = d;
      this.m_v2 = h;
      this.m_direction.Set(this.m_v2.x - this.m_v1.x, this.m_v2.y - this.m_v1.y);
      this.m_length = this.m_direction.Normalize();
      this.m_normal.Set(this.m_direction.y, -this.m_direction.x);
      this.m_coreV1.Set(-a.b2_toiSlop * (this.m_normal.x - this.m_direction.x) + this.m_v1.x, -a.b2_toiSlop * (this.m_normal.y - this.m_direction.y) + this.m_v1.y);
      this.m_coreV2.Set(-a.b2_toiSlop * (this.m_normal.x + this.m_direction.x) + this.m_v2.x, -a.b2_toiSlop * (this.m_normal.y + this.m_direction.y) + this.m_v2.y);
      this.m_cornerDir1 = this.m_normal;
      this.m_cornerDir2.Set(-this.m_normal.x, -this.m_normal.y);
    };
    m.prototype.SetPrevEdge = function (a, h, b, m) {
      this.m_prevEdge = a;
      this.m_coreV1 = h;
      this.m_cornerDir1 = b;
      this.m_cornerConvex1 = m;
    };
    m.prototype.SetNextEdge = function (a, h, b, m) {
      this.m_nextEdge = a;
      this.m_coreV2 = h;
      this.m_cornerDir2 = b;
      this.m_cornerConvex2 = m;
    };
    p.b2MassData = function () {
      this.mass = 0;
      this.center = new L(0, 0);
      this.I = 0;
    };
    k.inherit(g, k.Collision.Shapes.b2Shape);
    g.prototype.__super = k.Collision.Shapes.b2Shape.prototype;
    g.b2PolygonShape = function () {
      k.Collision.Shapes.b2Shape.b2Shape.apply(this, arguments);
    };
    g.prototype.Copy = function () {
      var a = new g();
      a.Set(this);
      return a;
    };
    g.prototype.Set = function (a) {
      this.__super.Set.call(this, a);
      if (k.is(a, g)) {
        a = a instanceof g ? a : null;
        this.m_centroid.SetV(a.m_centroid);
        this.m_vertexCount = a.m_vertexCount;
        this.Reserve(this.m_vertexCount);
        for (var d = 0; d < this.m_vertexCount; d++) this.m_vertices[d].SetV(a.m_vertices[d]), this.m_normals[d].SetV(a.m_normals[d]);
      }
    };
    g.prototype.SetAsArray = function (a, h) {
      void 0 === h && (h = 0);
      var d = new D(),
        b;
      for (b = 0; b < a.length; ++b) {
        var m = a[b];
        d.push(m);
      }
      this.SetAsVector(d, h);
    };
    g.AsArray = function (a, h) {
      void 0 === h && (h = 0);
      var d = new g();
      d.SetAsArray(a, h);
      return d;
    };
    g.prototype.SetAsVector = function (d, h) {
      void 0 === h && (h = 0);
      0 == h && (h = d.length);
      a.b2Assert(2 <= h);
      this.m_vertexCount = h;
      this.Reserve(h);
      for (h = 0; h < this.m_vertexCount; h++) this.m_vertices[h].SetV(d[h]);
      for (h = 0; h < this.m_vertexCount; ++h) {
        d = parseInt(h);
        var b = parseInt(h + 1 < this.m_vertexCount ? h + 1 : 0);
        d = w.SubtractVV(this.m_vertices[b], this.m_vertices[d]);
        a.b2Assert(d.LengthSquared() > Number.MIN_VALUE);
        this.m_normals[h].SetV(w.CrossVF(d, 1));
        this.m_normals[h].Normalize();
      }
      this.m_centroid = g.ComputeCentroid(this.m_vertices, this.m_vertexCount);
    };
    g.AsVector = function (a, h) {
      void 0 === h && (h = 0);
      var d = new g();
      d.SetAsVector(a, h);
      return d;
    };
    g.prototype.SetAsBox = function (a, h) {
      void 0 === a && (a = 0);
      void 0 === h && (h = 0);
      this.m_vertexCount = 4;
      this.Reserve(4);
      this.m_vertices[0].Set(-a, -h);
      this.m_vertices[1].Set(a, -h);
      this.m_vertices[2].Set(a, h);
      this.m_vertices[3].Set(-a, h);
      this.m_normals[0].Set(0, -1);
      this.m_normals[1].Set(1, 0);
      this.m_normals[2].Set(0, 1);
      this.m_normals[3].Set(-1, 0);
      this.m_centroid.SetZero();
    };
    g.AsBox = function (a, h) {
      void 0 === a && (a = 0);
      void 0 === h && (h = 0);
      var d = new g();
      d.SetAsBox(a, h);
      return d;
    };
    g.prototype.SetAsOrientedBox = function (a, h, b, m) {
      void 0 === a && (a = 0);
      void 0 === h && (h = 0);
      void 0 === b && (b = null);
      void 0 === m && (m = 0);
      this.m_vertexCount = 4;
      this.Reserve(4);
      this.m_vertices[0].Set(-a, -h);
      this.m_vertices[1].Set(a, -h);
      this.m_vertices[2].Set(a, h);
      this.m_vertices[3].Set(-a, h);
      this.m_normals[0].Set(0, -1);
      this.m_normals[1].Set(1, 0);
      this.m_normals[2].Set(0, 1);
      this.m_normals[3].Set(-1, 0);
      this.m_centroid = b;
      a = new O();
      a.position = b;
      a.R.Set(m);
      for (b = 0; b < this.m_vertexCount; ++b) this.m_vertices[b] = w.MulX(a, this.m_vertices[b]), this.m_normals[b] = w.MulMV(a.R, this.m_normals[b]);
    };
    g.AsOrientedBox = function (a, h, b, m) {
      void 0 === a && (a = 0);
      void 0 === h && (h = 0);
      void 0 === b && (b = null);
      void 0 === m && (m = 0);
      var d = new g();
      d.SetAsOrientedBox(a, h, b, m);
      return d;
    };
    g.prototype.SetAsEdge = function (a, h) {
      this.m_vertexCount = 2;
      this.Reserve(2);
      this.m_vertices[0].SetV(a);
      this.m_vertices[1].SetV(h);
      this.m_centroid.x = .5 * (a.x + h.x);
      this.m_centroid.y = .5 * (a.y + h.y);
      this.m_normals[0] = w.CrossVF(w.SubtractVV(h, a), 1);
      this.m_normals[0].Normalize();
      this.m_normals[1].x = -this.m_normals[0].x;
      this.m_normals[1].y = -this.m_normals[0].y;
    };
    g.AsEdge = function (a, h) {
      var d = new g();
      d.SetAsEdge(a, h);
      return d;
    };
    g.prototype.TestPoint = function (a, h) {
      var d = a.R;
      var b = h.x - a.position.x;
      a = h.y - a.position.y;
      h = b * d.col1.x + a * d.col1.y;
      for (var m = b * d.col2.x + a * d.col2.y, g = 0; g < this.m_vertexCount; ++g) if (d = this.m_vertices[g], b = h - d.x, a = m - d.y, d = this.m_normals[g], 0 < d.x * b + d.y * a) return !1;
      return !0;
    };
    g.prototype.RayCast = function (a, h, b) {
      var d = 0,
        m = h.maxFraction;
      var g = h.p1.x - b.position.x;
      var p = h.p1.y - b.position.y;
      var n = b.R;
      var w = g * n.col1.x + p * n.col1.y,
        x = g * n.col2.x + p * n.col2.y;
      g = h.p2.x - b.position.x;
      p = h.p2.y - b.position.y;
      n = b.R;
      h = g * n.col1.x + p * n.col1.y - w;
      n = g * n.col2.x + p * n.col2.y - x;
      for (var B = -1, G = 0; G < this.m_vertexCount; ++G) {
        var e = this.m_vertices[G];
        g = e.x - w;
        p = e.y - x;
        e = this.m_normals[G];
        g = e.x * g + e.y * p;
        p = e.x * h + e.y * n;
        if (0 == p) {
          if (0 > g) return !1;
        } else 0 > p && g < d * p ? (d = g / p, B = G) : 0 < p && g < m * p && (m = g / p);
        if (m < d - Number.MIN_VALUE) return !1;
      }
      return 0 <= B ? (a.fraction = d, n = b.R, e = this.m_normals[B], a.normal.x = n.col1.x * e.x + n.col2.x * e.y, a.normal.y = n.col1.y * e.x + n.col2.y * e.y, !0) : !1;
    };
    g.prototype.ComputeAABB = function (a, h) {
      for (var d = h.R, b = this.m_vertices[0], m = h.position.x + (d.col1.x * b.x + d.col2.x * b.y), g = h.position.y + (d.col1.y * b.x + d.col2.y * b.y), p = m, n = g, w = 1; w < this.m_vertexCount; ++w) {
        b = this.m_vertices[w];
        var x = h.position.x + (d.col1.x * b.x + d.col2.x * b.y);
        b = h.position.y + (d.col1.y * b.x + d.col2.y * b.y);
        m = m < x ? m : x;
        g = g < b ? g : b;
        p = p > x ? p : x;
        n = n > b ? n : b;
      }
      a.lowerBound.x = m - this.m_radius;
      a.lowerBound.y = g - this.m_radius;
      a.upperBound.x = p + this.m_radius;
      a.upperBound.y = n + this.m_radius;
    };
    g.prototype.ComputeMass = function (a, h) {
      void 0 === h && (h = 0);
      if (2 == this.m_vertexCount) a.center.x = .5 * (this.m_vertices[0].x + this.m_vertices[1].x), a.center.y = .5 * (this.m_vertices[0].y + this.m_vertices[1].y), a.mass = 0, a.I = 0;else {
        for (var d = 0, b = 0, m = 0, g = 0, p = 1 / 3, n = 0; n < this.m_vertexCount; ++n) {
          var w = this.m_vertices[n],
            x = n + 1 < this.m_vertexCount ? this.m_vertices[parseInt(n + 1)] : this.m_vertices[0],
            B = w.x - 0,
            z = w.y - 0,
            e = x.x - 0,
            r = x.y - 0,
            F = B * r - z * e,
            f = .5 * F;
          m += f;
          d += f * p * (0 + w.x + x.x);
          b += f * p * (0 + w.y + x.y);
          w = B;
          g += F * (p * (.25 * (w * w + e * w + e * e) + (0 * w + 0 * e)) + p * (.25 * (z * z + r * z + r * r) + (0 * z + 0 * r)));
        }
        a.mass = h * m;
        a.center.Set(1 / m * d, 1 / m * b);
        a.I = h * g;
      }
    };
    g.prototype.ComputeSubmergedArea = function (a, h, b, m) {
      void 0 === h && (h = 0);
      var d = w.MulTMV(b.R, a),
        g = h - w.Dot(a, b.position),
        n = new N(),
        x = 0,
        B = -1;
      h = -1;
      var z = !1;
      for (a = 0; a < this.m_vertexCount; ++a) {
        n[a] = w.Dot(d, this.m_vertices[a]) - g;
        var G = n[a] < -Number.MIN_VALUE;
        0 < a && (G ? z || (B = a - 1, x++) : z && (h = a - 1, x++));
        z = G;
      }
      switch (x) {
        case 0:
          return z ? (a = new p(), this.ComputeMass(a, 1), m.SetV(w.MulX(b, a.center)), a.mass) : 0;
        case 1:
          -1 == B ? B = this.m_vertexCount - 1 : h = this.m_vertexCount - 1;
      }
      a = parseInt((B + 1) % this.m_vertexCount);
      d = parseInt((h + 1) % this.m_vertexCount);
      g = (0 - n[B]) / (n[a] - n[B]);
      n = (0 - n[h]) / (n[d] - n[h]);
      B = new L(this.m_vertices[B].x * (1 - g) + this.m_vertices[a].x * g, this.m_vertices[B].y * (1 - g) + this.m_vertices[a].y * g);
      h = new L(this.m_vertices[h].x * (1 - n) + this.m_vertices[d].x * n, this.m_vertices[h].y * (1 - n) + this.m_vertices[d].y * n);
      n = 0;
      g = new L();
      for (x = this.m_vertices[a]; a != d;) a = (a + 1) % this.m_vertexCount, z = a == d ? h : this.m_vertices[a], G = .5 * ((x.x - B.x) * (z.y - B.y) - (x.y - B.y) * (z.x - B.x)), n += G, g.x += G * (B.x + x.x + z.x) / 3, g.y += G * (B.y + x.y + z.y) / 3, x = z;
      g.Multiply(1 / n);
      m.SetV(w.MulX(b, g));
      return n;
    };
    g.prototype.GetVertexCount = function () {
      return this.m_vertexCount;
    };
    g.prototype.GetVertices = function () {
      return this.m_vertices;
    };
    g.prototype.GetNormals = function () {
      return this.m_normals;
    };
    g.prototype.GetSupport = function (a) {
      for (var h = 0, d = this.m_vertices[0].x * a.x + this.m_vertices[0].y * a.y, b = 1; b < this.m_vertexCount; ++b) {
        var m = this.m_vertices[b].x * a.x + this.m_vertices[b].y * a.y;
        m > d && (h = b, d = m);
      }
      return h;
    };
    g.prototype.GetSupportVertex = function (a) {
      for (var h = 0, d = this.m_vertices[0].x * a.x + this.m_vertices[0].y * a.y, b = 1; b < this.m_vertexCount; ++b) {
        var m = this.m_vertices[b].x * a.x + this.m_vertices[b].y * a.y;
        m > d && (h = b, d = m);
      }
      return this.m_vertices[h];
    };
    g.prototype.Validate = function () {
      return !1;
    };
    g.prototype.b2PolygonShape = function () {
      this.__super.b2Shape.call(this);
      this.m_type = y.e_polygonShape;
      this.m_centroid = new L();
      this.m_vertices = new D();
      this.m_normals = new D();
    };
    g.prototype.Reserve = function (a) {
      void 0 === a && (a = 0);
      for (var h = parseInt(this.m_vertices.length); h < a; h++) this.m_vertices[h] = new L(), this.m_normals[h] = new L();
    };
    g.ComputeCentroid = function (a, h) {
      void 0 === h && (h = 0);
      for (var d = new L(), b = 0, m = 1 / 3, g = 0; g < h; ++g) {
        var p = a[g],
          n = g + 1 < h ? a[parseInt(g + 1)] : a[0],
          w = .5 * ((p.x - 0) * (n.y - 0) - (p.y - 0) * (n.x - 0));
        b += w;
        d.x += w * m * (0 + p.x + n.x);
        d.y += w * m * (0 + p.y + n.y);
      }
      d.x *= 1 / b;
      d.y *= 1 / b;
      return d;
    };
    g.ComputeOBB = function (a, h, b) {
      void 0 === b && (b = 0);
      var d,
        m = new D(b + 1);
      for (d = 0; d < b; ++d) m[d] = h[d];
      m[b] = m[0];
      h = Number.MAX_VALUE;
      for (d = 1; d <= b; ++d) {
        var g = m[parseInt(d - 1)],
          p = m[d].x - g.x,
          n = m[d].y - g.y,
          w = Math.sqrt(p * p + n * n);
        p /= w;
        n /= w;
        for (var x = -n, B = p, z = w = Number.MAX_VALUE, e = -Number.MAX_VALUE, r = -Number.MAX_VALUE, F = 0; F < b; ++F) {
          var f = m[F].x - g.x,
            v = m[F].y - g.y,
            A = p * f + n * v;
          f = x * f + B * v;
          A < w && (w = A);
          f < z && (z = f);
          A > e && (e = A);
          f > r && (r = f);
        }
        F = (e - w) * (r - z);
        F < .95 * h && (h = F, a.R.col1.x = p, a.R.col1.y = n, a.R.col2.x = x, a.R.col2.y = B, p = .5 * (w + e), n = .5 * (z + r), x = a.R, a.center.x = g.x + (x.col1.x * p + x.col2.x * n), a.center.y = g.y + (x.col1.y * p + x.col2.y * n), a.extents.x = .5 * (e - w), a.extents.y = .5 * (r - z));
      }
    };
    k.postDefs.push(function () {
      k.Collision.Shapes.b2PolygonShape.s_mat = new h();
    });
    y.b2Shape = function () {};
    y.prototype.Copy = function () {
      return null;
    };
    y.prototype.Set = function (a) {
      this.m_radius = a.m_radius;
    };
    y.prototype.GetType = function () {
      return this.m_type;
    };
    y.prototype.TestPoint = function () {
      return !1;
    };
    y.prototype.RayCast = function () {
      return !1;
    };
    y.prototype.ComputeAABB = function () {};
    y.prototype.ComputeMass = function () {};
    y.prototype.ComputeSubmergedArea = function () {
      return 0;
    };
    y.TestOverlap = function (a, h, b, m) {
      var d = new B();
      d.proxyA = new S();
      d.proxyA.Set(a);
      d.proxyB = new S();
      d.proxyB.Set(b);
      d.transformA = h;
      d.transformB = m;
      d.useRadii = !0;
      a = new T();
      a.count = 0;
      h = new x();
      z.Distance(h, a, d);
      return h.distance < 10 * Number.MIN_VALUE;
    };
    y.prototype.b2Shape = function () {
      this.m_type = y.e_unknownShape;
      this.m_radius = a.b2_linearSlop;
    };
    k.postDefs.push(function () {
      k.Collision.Shapes.b2Shape.e_unknownShape = -1;
      k.Collision.Shapes.b2Shape.e_circleShape = 0;
      k.Collision.Shapes.b2Shape.e_polygonShape = 1;
      k.Collision.Shapes.b2Shape.e_edgeShape = 2;
      k.Collision.Shapes.b2Shape.e_shapeTypeCount = 3;
      k.Collision.Shapes.b2Shape.e_hitCollide = 1;
      k.Collision.Shapes.b2Shape.e_missCollide = 0;
      k.Collision.Shapes.b2Shape.e_startsInsideCollide = -1;
    });
  })();
  (function () {
    var a = k.Common.b2Color,
      b = k.Common.b2Settings,
      n = k.Common.Math.b2Math;
    a.b2Color = function () {
      this._b = this._g = this._r = 0;
    };
    a.prototype.b2Color = function (a, b, g) {
      void 0 === a && (a = 0);
      void 0 === b && (b = 0);
      void 0 === g && (g = 0);
      this._r = k.parseUInt(255 * n.Clamp(a, 0, 1));
      this._g = k.parseUInt(255 * n.Clamp(b, 0, 1));
      this._b = k.parseUInt(255 * n.Clamp(g, 0, 1));
    };
    a.prototype.Set = function (a, b, g) {
      void 0 === a && (a = 0);
      void 0 === b && (b = 0);
      void 0 === g && (g = 0);
      this._r = k.parseUInt(255 * n.Clamp(a, 0, 1));
      this._g = k.parseUInt(255 * n.Clamp(b, 0, 1));
      this._b = k.parseUInt(255 * n.Clamp(g, 0, 1));
    };
    Object.defineProperty(a.prototype, "r", {
      enumerable: !1,
      configurable: !0,
      set: function (a) {
        void 0 === a && (a = 0);
        this._r = k.parseUInt(255 * n.Clamp(a, 0, 1));
      }
    });
    Object.defineProperty(a.prototype, "g", {
      enumerable: !1,
      configurable: !0,
      set: function (a) {
        void 0 === a && (a = 0);
        this._g = k.parseUInt(255 * n.Clamp(a, 0, 1));
      }
    });
    Object.defineProperty(a.prototype, "b", {
      enumerable: !1,
      configurable: !0,
      set: function (a) {
        void 0 === a && (a = 0);
        this._b = k.parseUInt(255 * n.Clamp(a, 0, 1));
      }
    });
    Object.defineProperty(a.prototype, "color", {
      enumerable: !1,
      configurable: !0,
      get: function () {
        return this._r << 16 | this._g << 8 | this._b;
      }
    });
    b.b2Settings = function () {};
    b.b2MixFriction = function (a, b) {
      void 0 === a && (a = 0);
      void 0 === b && (b = 0);
      return Math.sqrt(a * b);
    };
    b.b2MixRestitution = function (a, b) {
      void 0 === a && (a = 0);
      void 0 === b && (b = 0);
      return a > b ? a : b;
    };
    b.b2Assert = function (a) {
      if (!a) throw "Assertion Failed";
    };
    k.postDefs.push(function () {
      k.Common.b2Settings.VERSION = "2.1alpha";
      k.Common.b2Settings.USHRT_MAX = 65535;
      k.Common.b2Settings.b2_pi = Math.PI;
      k.Common.b2Settings.b2_maxManifoldPoints = 2;
      k.Common.b2Settings.b2_aabbExtension = .1;
      k.Common.b2Settings.b2_aabbMultiplier = 2;
      k.Common.b2Settings.b2_polygonRadius = 2 * b.b2_linearSlop;
      k.Common.b2Settings.b2_linearSlop = .005;
      k.Common.b2Settings.b2_angularSlop = 2 / 180 * b.b2_pi;
      k.Common.b2Settings.b2_toiSlop = 8 * b.b2_linearSlop;
      k.Common.b2Settings.b2_maxTOIContactsPerIsland = 32;
      k.Common.b2Settings.b2_maxTOIJointsPerIsland = 32;
      k.Common.b2Settings.b2_velocityThreshold = 1;
      k.Common.b2Settings.b2_maxLinearCorrection = .2;
      k.Common.b2Settings.b2_maxAngularCorrection = 8 / 180 * b.b2_pi;
      k.Common.b2Settings.b2_maxTranslation = 2;
      k.Common.b2Settings.b2_maxTranslationSquared = b.b2_maxTranslation * b.b2_maxTranslation;
      k.Common.b2Settings.b2_maxRotation = .5 * b.b2_pi;
      k.Common.b2Settings.b2_maxRotationSquared = b.b2_maxRotation * b.b2_maxRotation;
      k.Common.b2Settings.b2_contactBaumgarte = .2;
      k.Common.b2Settings.b2_timeToSleep = .5;
      k.Common.b2Settings.b2_linearSleepTolerance = .01;
      k.Common.b2Settings.b2_angularSleepTolerance = 2 / 180 * b.b2_pi;
    });
  })();
  (function () {
    var a = k.Common.Math.b2Mat22,
      b = k.Common.Math.b2Mat33,
      n = k.Common.Math.b2Math,
      m = k.Common.Math.b2Sweep,
      p = k.Common.Math.b2Transform,
      g = k.Common.Math.b2Vec2,
      y = k.Common.Math.b2Vec3;
    a.b2Mat22 = function () {
      this.col1 = new g();
      this.col2 = new g();
    };
    a.prototype.b2Mat22 = function () {
      this.SetIdentity();
    };
    a.FromAngle = function (h) {
      void 0 === h && (h = 0);
      var b = new a();
      b.Set(h);
      return b;
    };
    a.FromVV = function (h, b) {
      var g = new a();
      g.SetVV(h, b);
      return g;
    };
    a.prototype.Set = function (a) {
      void 0 === a && (a = 0);
      var h = Math.cos(a);
      a = Math.sin(a);
      this.col1.x = h;
      this.col2.x = -a;
      this.col1.y = a;
      this.col2.y = h;
    };
    a.prototype.SetVV = function (a, b) {
      this.col1.SetV(a);
      this.col2.SetV(b);
    };
    a.prototype.Copy = function () {
      var h = new a();
      h.SetM(this);
      return h;
    };
    a.prototype.SetM = function (a) {
      this.col1.SetV(a.col1);
      this.col2.SetV(a.col2);
    };
    a.prototype.AddM = function (a) {
      this.col1.x += a.col1.x;
      this.col1.y += a.col1.y;
      this.col2.x += a.col2.x;
      this.col2.y += a.col2.y;
    };
    a.prototype.SetIdentity = function () {
      this.col1.x = 1;
      this.col2.x = 0;
      this.col1.y = 0;
      this.col2.y = 1;
    };
    a.prototype.SetZero = function () {
      this.col1.x = 0;
      this.col2.x = 0;
      this.col1.y = 0;
      this.col2.y = 0;
    };
    a.prototype.GetAngle = function () {
      return Math.atan2(this.col1.y, this.col1.x);
    };
    a.prototype.GetInverse = function (a) {
      var h = this.col1.x,
        b = this.col2.x,
        g = this.col1.y,
        m = this.col2.y,
        n = h * m - b * g;
      0 != n && (n = 1 / n);
      a.col1.x = n * m;
      a.col2.x = -n * b;
      a.col1.y = -n * g;
      a.col2.y = n * h;
      return a;
    };
    a.prototype.Solve = function (a, b, g) {
      void 0 === b && (b = 0);
      void 0 === g && (g = 0);
      var h = this.col1.x,
        m = this.col2.x,
        n = this.col1.y,
        p = this.col2.y,
        w = h * p - m * n;
      0 != w && (w = 1 / w);
      a.x = w * (p * b - m * g);
      a.y = w * (h * g - n * b);
      return a;
    };
    a.prototype.Abs = function () {
      this.col1.Abs();
      this.col2.Abs();
    };
    b.b2Mat33 = function () {
      this.col1 = new y();
      this.col2 = new y();
      this.col3 = new y();
    };
    b.prototype.b2Mat33 = function (a, b, g) {
      void 0 === a && (a = null);
      void 0 === b && (b = null);
      void 0 === g && (g = null);
      a || b || g ? (this.col1.SetV(a), this.col2.SetV(b), this.col3.SetV(g)) : (this.col1.SetZero(), this.col2.SetZero(), this.col3.SetZero());
    };
    b.prototype.SetVVV = function (a, b, g) {
      this.col1.SetV(a);
      this.col2.SetV(b);
      this.col3.SetV(g);
    };
    b.prototype.Copy = function () {
      return new b(this.col1, this.col2, this.col3);
    };
    b.prototype.SetM = function (a) {
      this.col1.SetV(a.col1);
      this.col2.SetV(a.col2);
      this.col3.SetV(a.col3);
    };
    b.prototype.AddM = function (a) {
      this.col1.x += a.col1.x;
      this.col1.y += a.col1.y;
      this.col1.z += a.col1.z;
      this.col2.x += a.col2.x;
      this.col2.y += a.col2.y;
      this.col2.z += a.col2.z;
      this.col3.x += a.col3.x;
      this.col3.y += a.col3.y;
      this.col3.z += a.col3.z;
    };
    b.prototype.SetIdentity = function () {
      this.col1.x = 1;
      this.col2.x = 0;
      this.col3.x = 0;
      this.col1.y = 0;
      this.col2.y = 1;
      this.col3.y = 0;
      this.col1.z = 0;
      this.col2.z = 0;
      this.col3.z = 1;
    };
    b.prototype.SetZero = function () {
      this.col1.x = 0;
      this.col2.x = 0;
      this.col3.x = 0;
      this.col1.y = 0;
      this.col2.y = 0;
      this.col3.y = 0;
      this.col1.z = 0;
      this.col2.z = 0;
      this.col3.z = 0;
    };
    b.prototype.Solve22 = function (a, b, g) {
      void 0 === b && (b = 0);
      void 0 === g && (g = 0);
      var h = this.col1.x,
        m = this.col2.x,
        n = this.col1.y,
        p = this.col2.y,
        w = h * p - m * n;
      0 != w && (w = 1 / w);
      a.x = w * (p * b - m * g);
      a.y = w * (h * g - n * b);
      return a;
    };
    b.prototype.Solve33 = function (a, b, g, m) {
      void 0 === b && (b = 0);
      void 0 === g && (g = 0);
      void 0 === m && (m = 0);
      var h = this.col1.x,
        n = this.col1.y,
        p = this.col1.z,
        w = this.col2.x,
        y = this.col2.y,
        d = this.col2.z,
        O = this.col3.x,
        G = this.col3.y,
        J = this.col3.z,
        H = h * (y * J - d * G) + n * (d * O - w * J) + p * (w * G - y * O);
      0 != H && (H = 1 / H);
      a.x = H * (b * (y * J - d * G) + g * (d * O - w * J) + m * (w * G - y * O));
      a.y = H * (h * (g * J - m * G) + n * (m * O - b * J) + p * (b * G - g * O));
      a.z = H * (h * (y * m - d * g) + n * (d * b - w * m) + p * (w * g - y * b));
      return a;
    };
    n.b2Math = function () {};
    n.IsValid = function (a) {
      void 0 === a && (a = 0);
      return isFinite(a);
    };
    n.Dot = function (a, b) {
      return a.x * b.x + a.y * b.y;
    };
    n.CrossVV = function (a, b) {
      return a.x * b.y - a.y * b.x;
    };
    n.CrossVF = function (a, b) {
      void 0 === b && (b = 0);
      return new g(b * a.y, -b * a.x);
    };
    n.CrossFV = function (a, b) {
      void 0 === a && (a = 0);
      return new g(-a * b.y, a * b.x);
    };
    n.MulMV = function (a, b) {
      return new g(a.col1.x * b.x + a.col2.x * b.y, a.col1.y * b.x + a.col2.y * b.y);
    };
    n.MulTMV = function (a, b) {
      return new g(n.Dot(b, a.col1), n.Dot(b, a.col2));
    };
    n.MulX = function (a, b) {
      b = n.MulMV(a.R, b);
      b.x += a.position.x;
      b.y += a.position.y;
      return b;
    };
    n.MulXT = function (a, b) {
      b = n.SubtractVV(b, a.position);
      var h = b.x * a.R.col1.x + b.y * a.R.col1.y;
      b.y = b.x * a.R.col2.x + b.y * a.R.col2.y;
      b.x = h;
      return b;
    };
    n.AddVV = function (a, b) {
      return new g(a.x + b.x, a.y + b.y);
    };
    n.SubtractVV = function (a, b) {
      return new g(a.x - b.x, a.y - b.y);
    };
    n.Distance = function (a, b) {
      var h = a.x - b.x;
      a = a.y - b.y;
      return Math.sqrt(h * h + a * a);
    };
    n.DistanceSquared = function (a, b) {
      var h = a.x - b.x;
      a = a.y - b.y;
      return h * h + a * a;
    };
    n.MulFV = function (a, b) {
      void 0 === a && (a = 0);
      return new g(a * b.x, a * b.y);
    };
    n.AddMM = function (b, g) {
      return a.FromVV(n.AddVV(b.col1, g.col1), n.AddVV(b.col2, g.col2));
    };
    n.MulMM = function (b, g) {
      return a.FromVV(n.MulMV(b, g.col1), n.MulMV(b, g.col2));
    };
    n.MulTMM = function (b, m) {
      var h = new g(n.Dot(b.col1, m.col1), n.Dot(b.col2, m.col1));
      b = new g(n.Dot(b.col1, m.col2), n.Dot(b.col2, m.col2));
      return a.FromVV(h, b);
    };
    n.Abs = function (a) {
      void 0 === a && (a = 0);
      return 0 < a ? a : -a;
    };
    n.AbsV = function (a) {
      return new g(n.Abs(a.x), n.Abs(a.y));
    };
    n.AbsM = function (b) {
      return a.FromVV(n.AbsV(b.col1), n.AbsV(b.col2));
    };
    n.Min = function (a, b) {
      void 0 === a && (a = 0);
      void 0 === b && (b = 0);
      return a < b ? a : b;
    };
    n.MinV = function (a, b) {
      return new g(n.Min(a.x, b.x), n.Min(a.y, b.y));
    };
    n.Max = function (a, b) {
      void 0 === a && (a = 0);
      void 0 === b && (b = 0);
      return a > b ? a : b;
    };
    n.MaxV = function (a, b) {
      return new g(n.Max(a.x, b.x), n.Max(a.y, b.y));
    };
    n.Clamp = function (a, b, g) {
      void 0 === a && (a = 0);
      void 0 === b && (b = 0);
      void 0 === g && (g = 0);
      return a < b ? b : a > g ? g : a;
    };
    n.ClampV = function (a, b, g) {
      return n.MaxV(b, n.MinV(a, g));
    };
    n.Swap = function (a, b) {
      var h = a[0];
      a[0] = b[0];
      b[0] = h;
    };
    n.Random = function () {
      return 2 * Math.random() - 1;
    };
    n.RandomRange = function (a, b) {
      void 0 === a && (a = 0);
      void 0 === b && (b = 0);
      return (b - a) * Math.random() + a;
    };
    n.NextPowerOfTwo = function (a) {
      void 0 === a && (a = 0);
      a |= a >> 1 & 2147483647;
      a |= a >> 2 & 1073741823;
      a |= a >> 4 & 268435455;
      a |= a >> 8 & 16777215;
      return (a | a >> 16 & 65535) + 1;
    };
    n.IsPowerOfTwo = function (a) {
      void 0 === a && (a = 0);
      return 0 < a && 0 == (a & a - 1);
    };
    k.postDefs.push(function () {
      k.Common.Math.b2Math.b2Vec2_zero = new g(0, 0);
      k.Common.Math.b2Math.b2Mat22_identity = a.FromVV(new g(1, 0), new g(0, 1));
      k.Common.Math.b2Math.b2Transform_identity = new p(n.b2Vec2_zero, n.b2Mat22_identity);
    });
    m.b2Sweep = function () {
      this.localCenter = new g();
      this.c0 = new g();
      this.c = new g();
    };
    m.prototype.Set = function (a) {
      this.localCenter.SetV(a.localCenter);
      this.c0.SetV(a.c0);
      this.c.SetV(a.c);
      this.a0 = a.a0;
      this.a = a.a;
      this.t0 = a.t0;
    };
    m.prototype.Copy = function () {
      var a = new m();
      a.localCenter.SetV(this.localCenter);
      a.c0.SetV(this.c0);
      a.c.SetV(this.c);
      a.a0 = this.a0;
      a.a = this.a;
      a.t0 = this.t0;
      return a;
    };
    m.prototype.GetTransform = function (a, b) {
      void 0 === b && (b = 0);
      a.position.x = (1 - b) * this.c0.x + b * this.c.x;
      a.position.y = (1 - b) * this.c0.y + b * this.c.y;
      a.R.Set((1 - b) * this.a0 + b * this.a);
      b = a.R;
      a.position.x -= b.col1.x * this.localCenter.x + b.col2.x * this.localCenter.y;
      a.position.y -= b.col1.y * this.localCenter.x + b.col2.y * this.localCenter.y;
    };
    m.prototype.Advance = function (a) {
      void 0 === a && (a = 0);
      if (this.t0 < a && 1 - this.t0 > Number.MIN_VALUE) {
        var b = (a - this.t0) / (1 - this.t0);
        this.c0.x = (1 - b) * this.c0.x + b * this.c.x;
        this.c0.y = (1 - b) * this.c0.y + b * this.c.y;
        this.a0 = (1 - b) * this.a0 + b * this.a;
        this.t0 = a;
      }
    };
    p.b2Transform = function () {
      this.position = new g();
      this.R = new a();
    };
    p.prototype.b2Transform = function (a, b) {
      void 0 === a && (a = null);
      void 0 === b && (b = null);
      a && (this.position.SetV(a), this.R.SetM(b));
    };
    p.prototype.Initialize = function (a, b) {
      this.position.SetV(a);
      this.R.SetM(b);
    };
    p.prototype.SetIdentity = function () {
      this.position.SetZero();
      this.R.SetIdentity();
    };
    p.prototype.Set = function (a) {
      this.position.SetV(a.position);
      this.R.SetM(a.R);
    };
    p.prototype.GetAngle = function () {
      return Math.atan2(this.R.col1.y, this.R.col1.x);
    };
    g.b2Vec2 = function () {};
    g.prototype.b2Vec2 = function (a, b) {
      void 0 === a && (a = 0);
      void 0 === b && (b = 0);
      this.x = a;
      this.y = b;
    };
    g.prototype.SetZero = function () {
      this.y = this.x = 0;
    };
    g.prototype.Set = function (a, b) {
      void 0 === a && (a = 0);
      void 0 === b && (b = 0);
      this.x = a;
      this.y = b;
    };
    g.prototype.SetV = function (a) {
      this.x = a.x;
      this.y = a.y;
    };
    g.prototype.GetNegative = function () {
      return new g(-this.x, -this.y);
    };
    g.prototype.NegativeSelf = function () {
      this.x = -this.x;
      this.y = -this.y;
    };
    g.Make = function (a, b) {
      void 0 === a && (a = 0);
      void 0 === b && (b = 0);
      return new g(a, b);
    };
    g.prototype.Copy = function () {
      return new g(this.x, this.y);
    };
    g.prototype.Add = function (a) {
      this.x += a.x;
      this.y += a.y;
    };
    g.prototype.Subtract = function (a) {
      this.x -= a.x;
      this.y -= a.y;
    };
    g.prototype.Multiply = function (a) {
      void 0 === a && (a = 0);
      this.x *= a;
      this.y *= a;
    };
    g.prototype.MulM = function (a) {
      var b = this.x;
      this.x = a.col1.x * b + a.col2.x * this.y;
      this.y = a.col1.y * b + a.col2.y * this.y;
    };
    g.prototype.MulTM = function (a) {
      var b = n.Dot(this, a.col1);
      this.y = n.Dot(this, a.col2);
      this.x = b;
    };
    g.prototype.CrossVF = function (a) {
      void 0 === a && (a = 0);
      var b = this.x;
      this.x = a * this.y;
      this.y = -a * b;
    };
    g.prototype.CrossFV = function (a) {
      void 0 === a && (a = 0);
      var b = this.x;
      this.x = -a * this.y;
      this.y = a * b;
    };
    g.prototype.MinV = function (a) {
      this.x = this.x < a.x ? this.x : a.x;
      this.y = this.y < a.y ? this.y : a.y;
    };
    g.prototype.MaxV = function (a) {
      this.x = this.x > a.x ? this.x : a.x;
      this.y = this.y > a.y ? this.y : a.y;
    };
    g.prototype.Abs = function () {
      0 > this.x && (this.x = -this.x);
      0 > this.y && (this.y = -this.y);
    };
    g.prototype.Length = function () {
      return Math.sqrt(this.x * this.x + this.y * this.y);
    };
    g.prototype.LengthSquared = function () {
      return this.x * this.x + this.y * this.y;
    };
    g.prototype.Normalize = function () {
      var a = Math.sqrt(this.x * this.x + this.y * this.y);
      if (a < Number.MIN_VALUE) return 0;
      var b = 1 / a;
      this.x *= b;
      this.y *= b;
      return a;
    };
    g.prototype.IsValid = function () {
      return n.IsValid(this.x) && n.IsValid(this.y);
    };
    y.b2Vec3 = function () {};
    y.prototype.b2Vec3 = function (a, b, g) {
      void 0 === a && (a = 0);
      void 0 === b && (b = 0);
      void 0 === g && (g = 0);
      this.x = a;
      this.y = b;
      this.z = g;
    };
    y.prototype.SetZero = function () {
      this.x = this.y = this.z = 0;
    };
    y.prototype.Set = function (a, b, g) {
      void 0 === a && (a = 0);
      void 0 === b && (b = 0);
      void 0 === g && (g = 0);
      this.x = a;
      this.y = b;
      this.z = g;
    };
    y.prototype.SetV = function (a) {
      this.x = a.x;
      this.y = a.y;
      this.z = a.z;
    };
    y.prototype.GetNegative = function () {
      return new y(-this.x, -this.y, -this.z);
    };
    y.prototype.NegativeSelf = function () {
      this.x = -this.x;
      this.y = -this.y;
      this.z = -this.z;
    };
    y.prototype.Copy = function () {
      return new y(this.x, this.y, this.z);
    };
    y.prototype.Add = function (a) {
      this.x += a.x;
      this.y += a.y;
      this.z += a.z;
    };
    y.prototype.Subtract = function (a) {
      this.x -= a.x;
      this.y -= a.y;
      this.z -= a.z;
    };
    y.prototype.Multiply = function (a) {
      void 0 === a && (a = 0);
      this.x *= a;
      this.y *= a;
      this.z *= a;
    };
  })();
  (function () {
    var a = k.Common.Math.b2Math,
      b = k.Common.Math.b2Sweep,
      n = k.Common.Math.b2Transform,
      m = k.Common.Math.b2Vec2,
      p = k.Common.b2Color,
      g = k.Common.b2Settings,
      y = k.Collision.b2AABB,
      h = k.Collision.b2ContactPoint,
      w = k.Collision.b2DynamicTreeBroadPhase,
      O = k.Collision.b2RayCastInput,
      L = k.Collision.b2RayCastOutput,
      z = k.Collision.Shapes.b2CircleShape,
      B = k.Collision.Shapes.b2EdgeShape,
      x = k.Collision.Shapes.b2MassData,
      S = k.Collision.Shapes.b2PolygonShape,
      T = k.Collision.Shapes.b2Shape,
      d = k.Dynamics.b2Body,
      P = k.Dynamics.b2BodyDef,
      G = k.Dynamics.b2ContactFilter,
      J = k.Dynamics.b2ContactImpulse,
      H = k.Dynamics.b2ContactListener,
      Q = k.Dynamics.b2ContactManager,
      C = k.Dynamics.b2DebugDraw,
      V = k.Dynamics.b2DestructionListener,
      I = k.Dynamics.b2FilterData,
      M = k.Dynamics.b2Fixture,
      W = k.Dynamics.b2FixtureDef,
      R = k.Dynamics.b2Island,
      e = k.Dynamics.b2TimeStep,
      r = k.Dynamics.b2World,
      F = k.Dynamics.Contacts.b2Contact,
      f = k.Dynamics.Contacts.b2ContactFactory,
      v = k.Dynamics.Contacts.b2ContactSolver,
      A = k.Dynamics.Joints.b2Joint,
      K = k.Dynamics.Joints.b2PulleyJoint;
    d.b2Body = function () {
      this.m_xf = new n();
      this.m_sweep = new b();
      this.m_linearVelocity = new m();
      this.m_force = new m();
    };
    d.prototype.connectEdges = function (c, l, e) {
      void 0 === e && (e = 0);
      var b = Math.atan2(l.GetDirectionVector().y, l.GetDirectionVector().x);
      e = a.MulFV(Math.tan(.5 * (b - e)), l.GetDirectionVector());
      e = a.SubtractVV(e, l.GetNormalVector());
      e = a.MulFV(g.b2_toiSlop, e);
      e = a.AddVV(e, l.GetVertex1());
      var f = a.AddVV(c.GetDirectionVector(), l.GetDirectionVector());
      f.Normalize();
      var u = 0 < a.Dot(c.GetDirectionVector(), l.GetNormalVector());
      c.SetNextEdge(l, e, f, u);
      l.SetPrevEdge(c, e, f, u);
      return b;
    };
    d.prototype.CreateFixture = function (c) {
      if (1 == this.m_world.IsLocked()) return null;
      var a = new M();
      a.Create(this, this.m_xf, c);
      this.m_flags & d.e_activeFlag && a.CreateProxy(this.m_world.m_contactManager.m_broadPhase, this.m_xf);
      a.m_next = this.m_fixtureList;
      this.m_fixtureList = a;
      ++this.m_fixtureCount;
      a.m_body = this;
      0 < a.m_density && this.ResetMassData();
      this.m_world.m_flags |= r.e_newFixture;
      return a;
    };
    d.prototype.CreateFixture2 = function (c, a) {
      void 0 === a && (a = 0);
      var l = new W();
      l.shape = c;
      l.density = a;
      return this.CreateFixture(l);
    };
    d.prototype.DestroyFixture = function (c) {
      if (1 != this.m_world.IsLocked()) {
        for (var a = this.m_fixtureList, e = null; null != a;) {
          if (a == c) {
            e ? e.m_next = c.m_next : this.m_fixtureList = c.m_next;
            break;
          }
          e = a;
          a = a.m_next;
        }
        for (a = this.m_contactList; a;) {
          e = a.contact;
          a = a.next;
          var b = e.GetFixtureA(),
            f = e.GetFixtureB();
          c != b && c != f || this.m_world.m_contactManager.Destroy(e);
        }
        this.m_flags & d.e_activeFlag && c.DestroyProxy(this.m_world.m_contactManager.m_broadPhase);
        c.Destroy();
        c.m_body = null;
        c.m_next = null;
        --this.m_fixtureCount;
        this.ResetMassData();
      }
    };
    d.prototype.SetPositionAndAngle = function (c, a) {
      void 0 === a && (a = 0);
      if (1 != this.m_world.IsLocked()) {
        this.m_xf.R.Set(a);
        this.m_xf.position.SetV(c);
        c = this.m_xf.R;
        var e = this.m_sweep.localCenter;
        this.m_sweep.c.x = c.col1.x * e.x + c.col2.x * e.y;
        this.m_sweep.c.y = c.col1.y * e.x + c.col2.y * e.y;
        this.m_sweep.c.x += this.m_xf.position.x;
        this.m_sweep.c.y += this.m_xf.position.y;
        this.m_sweep.c0.SetV(this.m_sweep.c);
        this.m_sweep.a0 = this.m_sweep.a = a;
        c = this.m_world.m_contactManager.m_broadPhase;
        for (a = this.m_fixtureList; a; a = a.m_next) a.Synchronize(c, this.m_xf, this.m_xf);
        this.m_world.m_contactManager.FindNewContacts();
      }
    };
    d.prototype.SetTransform = function (c) {
      this.SetPositionAndAngle(c.position, c.GetAngle());
    };
    d.prototype.GetTransform = function () {
      return this.m_xf;
    };
    d.prototype.GetPosition = function () {
      return this.m_xf.position;
    };
    d.prototype.SetPosition = function (c) {
      this.SetPositionAndAngle(c, this.GetAngle());
    };
    d.prototype.GetAngle = function () {
      return this.m_sweep.a;
    };
    d.prototype.SetAngle = function (c) {
      void 0 === c && (c = 0);
      this.SetPositionAndAngle(this.GetPosition(), c);
    };
    d.prototype.GetWorldCenter = function () {
      return this.m_sweep.c;
    };
    d.prototype.GetLocalCenter = function () {
      return this.m_sweep.localCenter;
    };
    d.prototype.SetLinearVelocity = function (c) {
      this.m_type != d.b2_staticBody && this.m_linearVelocity.SetV(c);
    };
    d.prototype.GetLinearVelocity = function () {
      return this.m_linearVelocity;
    };
    d.prototype.SetAngularVelocity = function (c) {
      void 0 === c && (c = 0);
      this.m_type != d.b2_staticBody && (this.m_angularVelocity = c);
    };
    d.prototype.GetAngularVelocity = function () {
      return this.m_angularVelocity;
    };
    d.prototype.GetDefinition = function () {
      var c = new P();
      c.type = this.GetType();
      c.allowSleep = (this.m_flags & d.e_allowSleepFlag) == d.e_allowSleepFlag;
      c.angle = this.GetAngle();
      c.angularDamping = this.m_angularDamping;
      c.angularVelocity = this.m_angularVelocity;
      c.fixedRotation = (this.m_flags & d.e_fixedRotationFlag) == d.e_fixedRotationFlag;
      c.bullet = (this.m_flags & d.e_bulletFlag) == d.e_bulletFlag;
      c.awake = (this.m_flags & d.e_awakeFlag) == d.e_awakeFlag;
      c.linearDamping = this.m_linearDamping;
      c.linearVelocity.SetV(this.GetLinearVelocity());
      c.position = this.GetPosition();
      c.userData = this.GetUserData();
      return c;
    };
    d.prototype.ApplyForce = function (c, a) {
      this.m_type == d.b2_dynamicBody && (0 == this.IsAwake() && this.SetAwake(!0), this.m_force.x += c.x, this.m_force.y += c.y, this.m_torque += (a.x - this.m_sweep.c.x) * c.y - (a.y - this.m_sweep.c.y) * c.x);
    };
    d.prototype.ApplyTorque = function (c) {
      void 0 === c && (c = 0);
      this.m_type == d.b2_dynamicBody && (0 == this.IsAwake() && this.SetAwake(!0), this.m_torque += c);
    };
    d.prototype.ApplyImpulse = function (c, a) {
      this.m_type == d.b2_dynamicBody && (0 == this.IsAwake() && this.SetAwake(!0), this.m_linearVelocity.x += this.m_invMass * c.x, this.m_linearVelocity.y += this.m_invMass * c.y, this.m_angularVelocity += this.m_invI * ((a.x - this.m_sweep.c.x) * c.y - (a.y - this.m_sweep.c.y) * c.x));
    };
    d.prototype.Split = function (c) {
      for (var e = this.GetLinearVelocity().Copy(), b = this.GetAngularVelocity(), f = this.GetWorldCenter(), r = this.m_world.CreateBody(this.GetDefinition()), v, d = this.m_fixtureList; d;) if (c(d)) {
        var A = d.m_next;
        v ? v.m_next = A : this.m_fixtureList = A;
        this.m_fixtureCount--;
        d.m_next = r.m_fixtureList;
        r.m_fixtureList = d;
        r.m_fixtureCount++;
        d.m_body = r;
        d = A;
      } else v = d, d = d.m_next;
      this.ResetMassData();
      r.ResetMassData();
      v = this.GetWorldCenter();
      c = r.GetWorldCenter();
      v = a.AddVV(e, a.CrossFV(b, a.SubtractVV(v, f)));
      e = a.AddVV(e, a.CrossFV(b, a.SubtractVV(c, f)));
      this.SetLinearVelocity(v);
      r.SetLinearVelocity(e);
      this.SetAngularVelocity(b);
      r.SetAngularVelocity(b);
      this.SynchronizeFixtures();
      r.SynchronizeFixtures();
      return r;
    };
    d.prototype.Merge = function (c) {
      var a;
      for (a = c.m_fixtureList; a;) {
        var e = a.m_next;
        c.m_fixtureCount--;
        a.m_next = this.m_fixtureList;
        this.m_fixtureList = a;
        this.m_fixtureCount++;
        a.m_body = void 0;
        a = e;
      }
      this.GetWorldCenter();
      c.GetWorldCenter();
      this.GetLinearVelocity().Copy();
      c.GetLinearVelocity().Copy();
      this.GetAngularVelocity();
      c.GetAngularVelocity();
      this.ResetMassData();
      this.SynchronizeFixtures();
    };
    d.prototype.GetMass = function () {
      return this.m_mass;
    };
    d.prototype.GetInertia = function () {
      return this.m_I;
    };
    d.prototype.GetMassData = function (c) {
      c.mass = this.m_mass;
      c.I = this.m_I;
      c.center.SetV(this.m_sweep.localCenter);
    };
    d.prototype.SetMassData = function (c) {
      g.b2Assert(0 == this.m_world.IsLocked());
      if (1 != this.m_world.IsLocked() && this.m_type == d.b2_dynamicBody) {
        this.m_invI = this.m_I = this.m_invMass = 0;
        this.m_mass = c.mass;
        0 >= this.m_mass && (this.m_mass = 1);
        this.m_invMass = 1 / this.m_mass;
        0 < c.I && 0 == (this.m_flags & d.e_fixedRotationFlag) && (this.m_I = c.I - this.m_mass * (c.center.x * c.center.x + c.center.y * c.center.y), this.m_invI = 1 / this.m_I);
        var e = this.m_sweep.c.Copy();
        this.m_sweep.localCenter.SetV(c.center);
        this.m_sweep.c0.SetV(a.MulX(this.m_xf, this.m_sweep.localCenter));
        this.m_sweep.c.SetV(this.m_sweep.c0);
        this.m_linearVelocity.x += this.m_angularVelocity * -(this.m_sweep.c.y - e.y);
        this.m_linearVelocity.y += this.m_angularVelocity * +(this.m_sweep.c.x - e.x);
      }
    };
    d.prototype.ResetMassData = function () {
      this.m_invI = this.m_I = this.m_invMass = this.m_mass = 0;
      this.m_sweep.localCenter.SetZero();
      if (this.m_type != d.b2_staticBody && this.m_type != d.b2_kinematicBody) {
        for (var c = m.Make(0, 0), e = this.m_fixtureList; e; e = e.m_next) if (0 != e.m_density) {
          var b = e.GetMassData();
          this.m_mass += b.mass;
          c.x += b.center.x * b.mass;
          c.y += b.center.y * b.mass;
          this.m_I += b.I;
        }
        0 < this.m_mass ? (this.m_invMass = 1 / this.m_mass, c.x *= this.m_invMass, c.y *= this.m_invMass) : this.m_invMass = this.m_mass = 1;
        0 < this.m_I && 0 == (this.m_flags & d.e_fixedRotationFlag) ? (this.m_I -= this.m_mass * (c.x * c.x + c.y * c.y), this.m_I *= this.m_inertiaScale, g.b2Assert(0 < this.m_I), this.m_invI = 1 / this.m_I) : this.m_invI = this.m_I = 0;
        e = this.m_sweep.c.Copy();
        this.m_sweep.localCenter.SetV(c);
        this.m_sweep.c0.SetV(a.MulX(this.m_xf, this.m_sweep.localCenter));
        this.m_sweep.c.SetV(this.m_sweep.c0);
        this.m_linearVelocity.x += this.m_angularVelocity * -(this.m_sweep.c.y - e.y);
        this.m_linearVelocity.y += this.m_angularVelocity * +(this.m_sweep.c.x - e.x);
      }
    };
    d.prototype.GetWorldPoint = function (c) {
      var a = this.m_xf.R;
      c = new m(a.col1.x * c.x + a.col2.x * c.y, a.col1.y * c.x + a.col2.y * c.y);
      c.x += this.m_xf.position.x;
      c.y += this.m_xf.position.y;
      return c;
    };
    d.prototype.GetWorldVector = function (c) {
      return a.MulMV(this.m_xf.R, c);
    };
    d.prototype.GetLocalPoint = function (c) {
      return a.MulXT(this.m_xf, c);
    };
    d.prototype.GetLocalVector = function (c) {
      return a.MulTMV(this.m_xf.R, c);
    };
    d.prototype.GetLinearVelocityFromWorldPoint = function (c) {
      return new m(this.m_linearVelocity.x - this.m_angularVelocity * (c.y - this.m_sweep.c.y), this.m_linearVelocity.y + this.m_angularVelocity * (c.x - this.m_sweep.c.x));
    };
    d.prototype.GetLinearVelocityFromLocalPoint = function (c) {
      var a = this.m_xf.R;
      c = new m(a.col1.x * c.x + a.col2.x * c.y, a.col1.y * c.x + a.col2.y * c.y);
      c.x += this.m_xf.position.x;
      c.y += this.m_xf.position.y;
      return new m(this.m_linearVelocity.x - this.m_angularVelocity * (c.y - this.m_sweep.c.y), this.m_linearVelocity.y + this.m_angularVelocity * (c.x - this.m_sweep.c.x));
    };
    d.prototype.GetLinearDamping = function () {
      return this.m_linearDamping;
    };
    d.prototype.SetLinearDamping = function (c) {
      void 0 === c && (c = 0);
      this.m_linearDamping = c;
    };
    d.prototype.GetAngularDamping = function () {
      return this.m_angularDamping;
    };
    d.prototype.SetAngularDamping = function (c) {
      void 0 === c && (c = 0);
      this.m_angularDamping = c;
    };
    d.prototype.SetType = function (c) {
      void 0 === c && (c = 0);
      if (this.m_type != c) for (this.m_type = c, this.ResetMassData(), this.m_type == d.b2_staticBody && (this.m_linearVelocity.SetZero(), this.m_angularVelocity = 0), this.SetAwake(!0), this.m_force.SetZero(), this.m_torque = 0, c = this.m_contactList; c; c = c.next) c.contact.FlagForFiltering();
    };
    d.prototype.GetType = function () {
      return this.m_type;
    };
    d.prototype.SetBullet = function (c) {
      this.m_flags = c ? this.m_flags | d.e_bulletFlag : this.m_flags & ~d.e_bulletFlag;
    };
    d.prototype.IsBullet = function () {
      return (this.m_flags & d.e_bulletFlag) == d.e_bulletFlag;
    };
    d.prototype.SetSleepingAllowed = function (c) {
      c ? this.m_flags |= d.e_allowSleepFlag : (this.m_flags &= ~d.e_allowSleepFlag, this.SetAwake(!0));
    };
    d.prototype.SetAwake = function (c) {
      c ? (this.m_flags |= d.e_awakeFlag, this.m_sleepTime = 0) : (this.m_flags &= ~d.e_awakeFlag, this.m_sleepTime = 0, this.m_linearVelocity.SetZero(), this.m_angularVelocity = 0, this.m_force.SetZero(), this.m_torque = 0);
    };
    d.prototype.IsAwake = function () {
      return (this.m_flags & d.e_awakeFlag) == d.e_awakeFlag;
    };
    d.prototype.SetFixedRotation = function (c) {
      this.m_flags = c ? this.m_flags | d.e_fixedRotationFlag : this.m_flags & ~d.e_fixedRotationFlag;
      this.ResetMassData();
    };
    d.prototype.IsFixedRotation = function () {
      return (this.m_flags & d.e_fixedRotationFlag) == d.e_fixedRotationFlag;
    };
    d.prototype.SetActive = function (c) {
      if (c != this.IsActive()) {
        var a;
        if (c) for (this.m_flags |= d.e_activeFlag, c = this.m_world.m_contactManager.m_broadPhase, a = this.m_fixtureList; a; a = a.m_next) a.CreateProxy(c, this.m_xf);else {
          this.m_flags &= ~d.e_activeFlag;
          c = this.m_world.m_contactManager.m_broadPhase;
          for (a = this.m_fixtureList; a; a = a.m_next) a.DestroyProxy(c);
          for (c = this.m_contactList; c;) a = c, c = c.next, this.m_world.m_contactManager.Destroy(a.contact);
          this.m_contactList = null;
        }
      }
    };
    d.prototype.IsActive = function () {
      return (this.m_flags & d.e_activeFlag) == d.e_activeFlag;
    };
    d.prototype.IsSleepingAllowed = function () {
      return (this.m_flags & d.e_allowSleepFlag) == d.e_allowSleepFlag;
    };
    d.prototype.GetFixtureList = function () {
      return this.m_fixtureList;
    };
    d.prototype.GetJointList = function () {
      return this.m_jointList;
    };
    d.prototype.GetControllerList = function () {
      return this.m_controllerList;
    };
    d.prototype.GetContactList = function () {
      return this.m_contactList;
    };
    d.prototype.GetNext = function () {
      return this.m_next;
    };
    d.prototype.GetUserData = function () {
      return this.m_userData;
    };
    d.prototype.SetUserData = function (c) {
      this.m_userData = c;
    };
    d.prototype.GetWorld = function () {
      return this.m_world;
    };
    d.prototype.b2Body = function (c, a) {
      this.m_flags = 0;
      c.bullet && (this.m_flags |= d.e_bulletFlag);
      c.fixedRotation && (this.m_flags |= d.e_fixedRotationFlag);
      c.allowSleep && (this.m_flags |= d.e_allowSleepFlag);
      c.awake && (this.m_flags |= d.e_awakeFlag);
      c.active && (this.m_flags |= d.e_activeFlag);
      this.m_world = a;
      this.m_xf.position.SetV(c.position);
      this.m_xf.R.Set(c.angle);
      this.m_sweep.localCenter.SetZero();
      this.m_sweep.t0 = 1;
      this.m_sweep.a0 = this.m_sweep.a = c.angle;
      a = this.m_xf.R;
      var e = this.m_sweep.localCenter;
      this.m_sweep.c.x = a.col1.x * e.x + a.col2.x * e.y;
      this.m_sweep.c.y = a.col1.y * e.x + a.col2.y * e.y;
      this.m_sweep.c.x += this.m_xf.position.x;
      this.m_sweep.c.y += this.m_xf.position.y;
      this.m_sweep.c0.SetV(this.m_sweep.c);
      this.m_contactList = this.m_controllerList = this.m_jointList = null;
      this.m_controllerCount = 0;
      this.m_next = this.m_prev = null;
      this.m_linearVelocity.SetV(c.linearVelocity);
      this.m_angularVelocity = c.angularVelocity;
      this.m_linearDamping = c.linearDamping;
      this.m_angularDamping = c.angularDamping;
      this.m_force.Set(0, 0);
      this.m_sleepTime = this.m_torque = 0;
      this.m_type = c.type;
      this.m_invMass = this.m_type == d.b2_dynamicBody ? this.m_mass = 1 : this.m_mass = 0;
      this.m_invI = this.m_I = 0;
      this.m_inertiaScale = c.inertiaScale;
      this.m_userData = c.userData;
      this.m_fixtureList = null;
      this.m_fixtureCount = 0;
    };
    d.prototype.SynchronizeFixtures = function () {
      var c = d.s_xf1;
      c.R.Set(this.m_sweep.a0);
      var a = c.R,
        e = this.m_sweep.localCenter;
      c.position.x = this.m_sweep.c0.x - (a.col1.x * e.x + a.col2.x * e.y);
      c.position.y = this.m_sweep.c0.y - (a.col1.y * e.x + a.col2.y * e.y);
      e = this.m_world.m_contactManager.m_broadPhase;
      for (a = this.m_fixtureList; a; a = a.m_next) a.Synchronize(e, c, this.m_xf);
    };
    d.prototype.SynchronizeTransform = function () {
      this.m_xf.R.Set(this.m_sweep.a);
      var c = this.m_xf.R,
        a = this.m_sweep.localCenter;
      this.m_xf.position.x = this.m_sweep.c.x - (c.col1.x * a.x + c.col2.x * a.y);
      this.m_xf.position.y = this.m_sweep.c.y - (c.col1.y * a.x + c.col2.y * a.y);
    };
    d.prototype.ShouldCollide = function (c) {
      if (this.m_type != d.b2_dynamicBody && c.m_type != d.b2_dynamicBody) return !1;
      for (var a = this.m_jointList; a; a = a.next) if (a.other == c && 0 == a.joint.m_collideConnected) return !1;
      return !0;
    };
    d.prototype.Advance = function (c) {
      void 0 === c && (c = 0);
      this.m_sweep.Advance(c);
      this.m_sweep.c.SetV(this.m_sweep.c0);
      this.m_sweep.a = this.m_sweep.a0;
      this.SynchronizeTransform();
    };
    k.postDefs.push(function () {
      k.Dynamics.b2Body.s_xf1 = new n();
      k.Dynamics.b2Body.e_islandFlag = 1;
      k.Dynamics.b2Body.e_awakeFlag = 2;
      k.Dynamics.b2Body.e_allowSleepFlag = 4;
      k.Dynamics.b2Body.e_bulletFlag = 8;
      k.Dynamics.b2Body.e_fixedRotationFlag = 16;
      k.Dynamics.b2Body.e_activeFlag = 32;
      k.Dynamics.b2Body.b2_staticBody = 0;
      k.Dynamics.b2Body.b2_kinematicBody = 1;
      k.Dynamics.b2Body.b2_dynamicBody = 2;
    });
    P.b2BodyDef = function () {
      this.position = new m();
      this.linearVelocity = new m();
    };
    P.prototype.b2BodyDef = function () {
      this.userData = null;
      this.position.Set(0, 0);
      this.angle = 0;
      this.linearVelocity.Set(0, 0);
      this.angularDamping = this.linearDamping = this.angularVelocity = 0;
      this.awake = this.allowSleep = !0;
      this.bullet = this.fixedRotation = !1;
      this.type = d.b2_staticBody;
      this.active = !0;
      this.inertiaScale = 1;
    };
    G.b2ContactFilter = function () {};
    G.prototype.ShouldCollide = function (c, a) {
      c = c.GetFilterData();
      a = a.GetFilterData();
      return c.groupIndex == a.groupIndex && 0 != c.groupIndex ? 0 < c.groupIndex : 0 != (c.maskBits & a.categoryBits) && 0 != (c.categoryBits & a.maskBits);
    };
    G.prototype.RayCollide = function (c, a) {
      return c ? this.ShouldCollide(c instanceof M ? c : null, a) : !0;
    };
    k.postDefs.push(function () {
      k.Dynamics.b2ContactFilter.b2_defaultFilter = new G();
    });
    J.b2ContactImpulse = function () {
      this.normalImpulses = new N(g.b2_maxManifoldPoints);
      this.tangentImpulses = new N(g.b2_maxManifoldPoints);
    };
    H.b2ContactListener = function () {};
    H.prototype.BeginContact = function () {};
    H.prototype.EndContact = function () {};
    H.prototype.PreSolve = function () {};
    H.prototype.PostSolve = function () {};
    k.postDefs.push(function () {
      k.Dynamics.b2ContactListener.b2_defaultListener = new H();
    });
    Q.b2ContactManager = function () {};
    Q.prototype.b2ContactManager = function () {
      this.m_world = null;
      this.m_contactCount = 0;
      this.m_contactFilter = G.b2_defaultFilter;
      this.m_contactListener = H.b2_defaultListener;
      this.m_contactFactory = new f(this.m_allocator);
      this.m_broadPhase = new w();
    };
    Q.prototype.AddPair = function (c, a) {
      c = c instanceof M ? c : null;
      a = a instanceof M ? a : null;
      var e = c.GetBody(),
        l = a.GetBody();
      if (e != l) {
        for (var b = l.GetContactList(); b;) {
          if (b.other == e) {
            var f = b.contact.GetFixtureA(),
              r = b.contact.GetFixtureB();
            if (f == c && r == a || f == a && r == c) return;
          }
          b = b.next;
        }
        0 != l.ShouldCollide(e) && 0 != this.m_contactFilter.ShouldCollide(c, a) && (b = this.m_contactFactory.Create(c, a), c = b.GetFixtureA(), a = b.GetFixtureB(), e = c.m_body, l = a.m_body, b.m_prev = null, b.m_next = this.m_world.m_contactList, null != this.m_world.m_contactList && (this.m_world.m_contactList.m_prev = b), this.m_world.m_contactList = b, b.m_nodeA.contact = b, b.m_nodeA.other = l, b.m_nodeA.prev = null, b.m_nodeA.next = e.m_contactList, null != e.m_contactList && (e.m_contactList.prev = b.m_nodeA), e.m_contactList = b.m_nodeA, b.m_nodeB.contact = b, b.m_nodeB.other = e, b.m_nodeB.prev = null, b.m_nodeB.next = l.m_contactList, null != l.m_contactList && (l.m_contactList.prev = b.m_nodeB), l.m_contactList = b.m_nodeB, ++this.m_world.m_contactCount);
      }
    };
    Q.prototype.FindNewContacts = function () {
      this.m_broadPhase.UpdatePairs(k.generateCallback(this, this.AddPair));
    };
    Q.prototype.Destroy = function (c) {
      var a = c.GetFixtureA(),
        e = c.GetFixtureB();
      a = a.GetBody();
      e = e.GetBody();
      c.IsTouching() && this.m_contactListener.EndContact(c);
      c.m_prev && (c.m_prev.m_next = c.m_next);
      c.m_next && (c.m_next.m_prev = c.m_prev);
      c == this.m_world.m_contactList && (this.m_world.m_contactList = c.m_next);
      c.m_nodeA.prev && (c.m_nodeA.prev.next = c.m_nodeA.next);
      c.m_nodeA.next && (c.m_nodeA.next.prev = c.m_nodeA.prev);
      c.m_nodeA == a.m_contactList && (a.m_contactList = c.m_nodeA.next);
      c.m_nodeB.prev && (c.m_nodeB.prev.next = c.m_nodeB.next);
      c.m_nodeB.next && (c.m_nodeB.next.prev = c.m_nodeB.prev);
      c.m_nodeB == e.m_contactList && (e.m_contactList = c.m_nodeB.next);
      this.m_contactFactory.Destroy(c);
      --this.m_contactCount;
    };
    Q.prototype.Collide = function () {
      for (var c = this.m_world.m_contactList; c;) {
        var a = c.GetFixtureA(),
          e = c.GetFixtureB(),
          b = a.GetBody(),
          f = e.GetBody();
        if (0 == b.IsAwake() && 0 == f.IsAwake()) c = c.GetNext();else {
          if (c.m_flags & F.e_filterFlag) {
            if (0 == f.ShouldCollide(b)) {
              a = c;
              c = a.GetNext();
              this.Destroy(a);
              continue;
            }
            if (0 == this.m_contactFilter.ShouldCollide(a, e)) {
              a = c;
              c = a.GetNext();
              this.Destroy(a);
              continue;
            }
            c.m_flags &= ~F.e_filterFlag;
          }
          0 == this.m_broadPhase.TestOverlap(a.m_proxy, e.m_proxy) ? (a = c, c = a.GetNext(), this.Destroy(a)) : (c.Update(this.m_contactListener), c = c.GetNext());
        }
      }
    };
    k.postDefs.push(function () {
      k.Dynamics.b2ContactManager.s_evalCP = new h();
    });
    C.b2DebugDraw = function () {};
    C.prototype.b2DebugDraw = function () {};
    C.prototype.SetFlags = function () {};
    C.prototype.GetFlags = function () {};
    C.prototype.AppendFlags = function () {};
    C.prototype.ClearFlags = function () {};
    C.prototype.SetSprite = function () {};
    C.prototype.GetSprite = function () {};
    C.prototype.SetDrawScale = function () {};
    C.prototype.GetDrawScale = function () {};
    C.prototype.SetLineThickness = function () {};
    C.prototype.GetLineThickness = function () {};
    C.prototype.SetAlpha = function () {};
    C.prototype.GetAlpha = function () {};
    C.prototype.SetFillAlpha = function () {};
    C.prototype.GetFillAlpha = function () {};
    C.prototype.SetXFormScale = function () {};
    C.prototype.GetXFormScale = function () {};
    C.prototype.DrawPolygon = function () {};
    C.prototype.DrawSolidPolygon = function () {};
    C.prototype.DrawCircle = function () {};
    C.prototype.DrawSolidCircle = function () {};
    C.prototype.DrawSegment = function () {};
    C.prototype.DrawTransform = function () {};
    k.postDefs.push(function () {
      k.Dynamics.b2DebugDraw.e_shapeBit = 1;
      k.Dynamics.b2DebugDraw.e_jointBit = 2;
      k.Dynamics.b2DebugDraw.e_aabbBit = 4;
      k.Dynamics.b2DebugDraw.e_pairBit = 8;
      k.Dynamics.b2DebugDraw.e_centerOfMassBit = 16;
      k.Dynamics.b2DebugDraw.e_controllerBit = 32;
    });
    V.b2DestructionListener = function () {};
    V.prototype.SayGoodbyeJoint = function () {};
    V.prototype.SayGoodbyeFixture = function () {};
    I.b2FilterData = function () {
      this.categoryBits = 1;
      this.maskBits = 65535;
      this.groupIndex = 0;
    };
    I.prototype.Copy = function () {
      var c = new I();
      c.categoryBits = this.categoryBits;
      c.maskBits = this.maskBits;
      c.groupIndex = this.groupIndex;
      return c;
    };
    M.b2Fixture = function () {
      this.m_filter = new I();
    };
    M.prototype.GetType = function () {
      return this.m_shape.GetType();
    };
    M.prototype.GetShape = function () {
      return this.m_shape;
    };
    M.prototype.SetSensor = function (c) {
      if (this.m_isSensor != c && (this.m_isSensor = c, null != this.m_body)) for (c = this.m_body.GetContactList(); c;) {
        var a = c.contact,
          e = a.GetFixtureA(),
          b = a.GetFixtureB();
        e != this && b != this || a.SetSensor(e.IsSensor() || b.IsSensor());
        c = c.next;
      }
    };
    M.prototype.IsSensor = function () {
      return this.m_isSensor;
    };
    M.prototype.SetFilterData = function (c) {
      this.m_filter = c.Copy();
      if (!this.m_body) for (c = this.m_body.GetContactList(); c;) {
        var a = c.contact,
          e = a.GetFixtureA(),
          b = a.GetFixtureB();
        e != this && b != this || a.FlagForFiltering();
        c = c.next;
      }
    };
    M.prototype.GetFilterData = function () {
      return this.m_filter.Copy();
    };
    M.prototype.GetBody = function () {
      return this.m_body;
    };
    M.prototype.GetNext = function () {
      return this.m_next;
    };
    M.prototype.GetUserData = function () {
      return this.m_userData;
    };
    M.prototype.SetUserData = function (c) {
      this.m_userData = c;
    };
    M.prototype.TestPoint = function (c) {
      return this.m_shape.TestPoint(this.m_body.GetTransform(), c);
    };
    M.prototype.RayCast = function (c, a) {
      return this.m_shape.RayCast(c, a, this.m_body.GetTransform());
    };
    M.prototype.GetMassData = function (c) {
      void 0 === c && (c = null);
      null == c && (c = new x());
      this.m_shape.ComputeMass(c, this.m_density);
      return c;
    };
    M.prototype.SetDensity = function (c) {
      void 0 === c && (c = 0);
      this.m_density = c;
    };
    M.prototype.GetDensity = function () {
      return this.m_density;
    };
    M.prototype.GetFriction = function () {
      return this.m_friction;
    };
    M.prototype.SetFriction = function (c) {
      void 0 === c && (c = 0);
      this.m_friction = c;
    };
    M.prototype.GetRestitution = function () {
      return this.m_restitution;
    };
    M.prototype.SetRestitution = function (c) {
      void 0 === c && (c = 0);
      this.m_restitution = c;
    };
    M.prototype.GetAABB = function () {
      return this.m_aabb;
    };
    M.prototype.b2Fixture = function () {
      this.m_aabb = new y();
      this.m_shape = this.m_next = this.m_body = this.m_userData = null;
      this.m_restitution = this.m_friction = this.m_density = 0;
    };
    M.prototype.Create = function (c, a, e) {
      this.m_userData = e.userData;
      this.m_friction = e.friction;
      this.m_restitution = e.restitution;
      this.m_body = c;
      this.m_next = null;
      this.m_filter = e.filter.Copy();
      this.m_isSensor = e.isSensor;
      this.m_shape = e.shape.Copy();
      this.m_density = e.density;
    };
    M.prototype.Destroy = function () {
      this.m_shape = null;
    };
    M.prototype.CreateProxy = function (c, a) {
      this.m_shape.ComputeAABB(this.m_aabb, a);
      this.m_proxy = c.CreateProxy(this.m_aabb, this);
    };
    M.prototype.DestroyProxy = function (c) {
      null != this.m_proxy && (c.DestroyProxy(this.m_proxy), this.m_proxy = null);
    };
    M.prototype.Synchronize = function (c, e, b) {
      if (this.m_proxy) {
        var l = new y(),
          f = new y();
        this.m_shape.ComputeAABB(l, e);
        this.m_shape.ComputeAABB(f, b);
        this.m_aabb.Combine(l, f);
        e = a.SubtractVV(b.position, e.position);
        c.MoveProxy(this.m_proxy, this.m_aabb, e);
      }
    };
    W.b2FixtureDef = function () {
      this.filter = new I();
    };
    W.prototype.b2FixtureDef = function () {
      this.userData = this.shape = null;
      this.friction = .2;
      this.density = this.restitution = 0;
      this.filter.categoryBits = 1;
      this.filter.maskBits = 65535;
      this.filter.groupIndex = 0;
      this.isSensor = !1;
    };
    R.b2Island = function () {};
    R.prototype.b2Island = function () {
      this.m_bodies = new D();
      this.m_contacts = new D();
      this.m_joints = new D();
    };
    R.prototype.Initialize = function (c, a, e, b, f, r) {
      void 0 === c && (c = 0);
      void 0 === a && (a = 0);
      void 0 === e && (e = 0);
      this.m_bodyCapacity = c;
      this.m_contactCapacity = a;
      this.m_jointCapacity = e;
      this.m_jointCount = this.m_contactCount = this.m_bodyCount = 0;
      this.m_allocator = b;
      this.m_listener = f;
      this.m_contactSolver = r;
      for (b = this.m_bodies.length; b < c; b++) this.m_bodies[b] = null;
      for (b = this.m_contacts.length; b < a; b++) this.m_contacts[b] = null;
      for (b = this.m_joints.length; b < e; b++) this.m_joints[b] = null;
    };
    R.prototype.Clear = function () {
      this.m_jointCount = this.m_contactCount = this.m_bodyCount = 0;
    };
    R.prototype.Solve = function (c, e, b) {
      var l;
      for (l = 0; l < this.m_bodyCount; ++l) {
        var f = this.m_bodies[l];
        f.GetType() == d.b2_dynamicBody && (f.m_linearVelocity.x += c.dt * (e.x + f.m_invMass * f.m_force.x), f.m_linearVelocity.y += c.dt * (e.y + f.m_invMass * f.m_force.y), f.m_angularVelocity += c.dt * f.m_invI * f.m_torque, f.m_linearVelocity.Multiply(a.Clamp(1 - c.dt * f.m_linearDamping, 0, 1)), f.m_angularVelocity *= a.Clamp(1 - c.dt * f.m_angularDamping, 0, 1));
      }
      this.m_contactSolver.Initialize(c, this.m_contacts, this.m_contactCount, this.m_allocator);
      e = this.m_contactSolver;
      e.InitVelocityConstraints(c);
      for (l = 0; l < this.m_jointCount; ++l) {
        var r = this.m_joints[l];
        r.InitVelocityConstraints(c);
      }
      for (l = 0; l < c.velocityIterations; ++l) {
        for (f = 0; f < this.m_jointCount; ++f) r = this.m_joints[f], r.SolveVelocityConstraints(c);
        e.SolveVelocityConstraints();
      }
      for (l = 0; l < this.m_jointCount; ++l) r = this.m_joints[l], r.FinalizeVelocityConstraints();
      e.FinalizeVelocityConstraints();
      for (l = 0; l < this.m_bodyCount; ++l) if (f = this.m_bodies[l], f.GetType() != d.b2_staticBody) {
        var v = c.dt * f.m_linearVelocity.x,
          u = c.dt * f.m_linearVelocity.y;
        v * v + u * u > g.b2_maxTranslationSquared && (f.m_linearVelocity.Normalize(), f.m_linearVelocity.x = f.m_linearVelocity.x * g.b2_maxTranslation * c.inv_dt, f.m_linearVelocity.y = f.m_linearVelocity.y * g.b2_maxTranslation * c.inv_dt);
        v = c.dt * f.m_angularVelocity;
        v * v > g.b2_maxRotationSquared && (f.m_angularVelocity = 0 > f.m_angularVelocity ? -g.b2_maxRotation * c.inv_dt : g.b2_maxRotation * c.inv_dt);
        f.m_sweep.c0.SetV(f.m_sweep.c);
        f.m_sweep.a0 = f.m_sweep.a;
        f.m_sweep.c.x += c.dt * f.m_linearVelocity.x;
        f.m_sweep.c.y += c.dt * f.m_linearVelocity.y;
        f.m_sweep.a += c.dt * f.m_angularVelocity;
        f.SynchronizeTransform();
      }
      for (l = 0; l < c.positionIterations; ++l) {
        v = e.SolvePositionConstraints(g.b2_contactBaumgarte);
        u = !0;
        for (f = 0; f < this.m_jointCount; ++f) r = this.m_joints[f], r = r.SolvePositionConstraints(g.b2_contactBaumgarte), u = u && r;
        if (v && u) break;
      }
      this.Report(e.m_constraints);
      if (b) {
        b = Number.MAX_VALUE;
        e = g.b2_linearSleepTolerance * g.b2_linearSleepTolerance;
        v = g.b2_angularSleepTolerance * g.b2_angularSleepTolerance;
        for (l = 0; l < this.m_bodyCount; ++l) f = this.m_bodies[l], f.GetType() != d.b2_staticBody && (0 == (f.m_flags & d.e_allowSleepFlag) && (b = f.m_sleepTime = 0), 0 == (f.m_flags & d.e_allowSleepFlag) || f.m_angularVelocity * f.m_angularVelocity > v || a.Dot(f.m_linearVelocity, f.m_linearVelocity) > e ? b = f.m_sleepTime = 0 : (f.m_sleepTime += c.dt, b = a.Min(b, f.m_sleepTime)));
        if (b >= g.b2_timeToSleep) for (l = 0; l < this.m_bodyCount; ++l) f = this.m_bodies[l], f.SetAwake(!1);
      }
    };
    R.prototype.SolveTOI = function (c) {
      var a, e;
      this.m_contactSolver.Initialize(c, this.m_contacts, this.m_contactCount, this.m_allocator);
      var f = this.m_contactSolver;
      for (a = 0; a < this.m_jointCount; ++a) this.m_joints[a].InitVelocityConstraints(c);
      for (a = 0; a < c.velocityIterations; ++a) for (f.SolveVelocityConstraints(), e = 0; e < this.m_jointCount; ++e) this.m_joints[e].SolveVelocityConstraints(c);
      for (a = 0; a < this.m_bodyCount; ++a) if (e = this.m_bodies[a], e.GetType() != d.b2_staticBody) {
        var b = c.dt * e.m_linearVelocity.x,
          r = c.dt * e.m_linearVelocity.y;
        b * b + r * r > g.b2_maxTranslationSquared && (e.m_linearVelocity.Normalize(), e.m_linearVelocity.x = e.m_linearVelocity.x * g.b2_maxTranslation * c.inv_dt, e.m_linearVelocity.y = e.m_linearVelocity.y * g.b2_maxTranslation * c.inv_dt);
        b = c.dt * e.m_angularVelocity;
        b * b > g.b2_maxRotationSquared && (e.m_angularVelocity = 0 > e.m_angularVelocity ? -g.b2_maxRotation * c.inv_dt : g.b2_maxRotation * c.inv_dt);
        e.m_sweep.c0.SetV(e.m_sweep.c);
        e.m_sweep.a0 = e.m_sweep.a;
        e.m_sweep.c.x += c.dt * e.m_linearVelocity.x;
        e.m_sweep.c.y += c.dt * e.m_linearVelocity.y;
        e.m_sweep.a += c.dt * e.m_angularVelocity;
        e.SynchronizeTransform();
      }
      for (a = 0; a < c.positionIterations; ++a) {
        b = f.SolvePositionConstraints(.75);
        r = !0;
        for (e = 0; e < this.m_jointCount; ++e) {
          var v = this.m_joints[e].SolvePositionConstraints(g.b2_contactBaumgarte);
          r = r && v;
        }
        if (b && r) break;
      }
      this.Report(f.m_constraints);
    };
    R.prototype.Report = function (c) {
      if (null != this.m_listener) for (var a = 0; a < this.m_contactCount; ++a) {
        for (var e = this.m_contacts[a], f = c[a], b = 0; b < f.pointCount; ++b) R.s_impulse.normalImpulses[b] = f.points[b].normalImpulse, R.s_impulse.tangentImpulses[b] = f.points[b].tangentImpulse;
        this.m_listener.PostSolve(e, R.s_impulse);
      }
    };
    R.prototype.AddBody = function (c) {
      c.m_islandIndex = this.m_bodyCount;
      this.m_bodies[this.m_bodyCount++] = c;
    };
    R.prototype.AddContact = function (c) {
      this.m_contacts[this.m_contactCount++] = c;
    };
    R.prototype.AddJoint = function (c) {
      this.m_joints[this.m_jointCount++] = c;
    };
    k.postDefs.push(function () {
      k.Dynamics.b2Island.s_impulse = new J();
    });
    e.b2TimeStep = function () {};
    e.prototype.Set = function (c) {
      this.dt = c.dt;
      this.inv_dt = c.inv_dt;
      this.positionIterations = c.positionIterations;
      this.velocityIterations = c.velocityIterations;
      this.warmStarting = c.warmStarting;
    };
    r.b2World = function () {
      this.s_stack = new D();
      this.m_contactManager = new Q();
      this.m_contactSolver = new v();
      this.m_island = new R();
    };
    r.prototype.b2World = function (c, a) {
      this.m_controllerList = this.m_jointList = this.m_contactList = this.m_bodyList = this.m_debugDraw = this.m_destructionListener = null;
      this.m_controllerCount = this.m_jointCount = this.m_contactCount = this.m_bodyCount = 0;
      r.m_warmStarting = !0;
      r.m_continuousPhysics = !0;
      this.m_allowSleep = a;
      this.m_gravity = c;
      this.m_inv_dt0 = 0;
      this.m_contactManager.m_world = this;
      c = new P();
      this.m_groundBody = this.CreateBody(c);
    };
    r.prototype.SetDestructionListener = function (c) {
      this.m_destructionListener = c;
    };
    r.prototype.SetContactFilter = function (c) {
      this.m_contactManager.m_contactFilter = c;
    };
    r.prototype.SetContactListener = function (c) {
      this.m_contactManager.m_contactListener = c;
    };
    r.prototype.SetDebugDraw = function (c) {
      this.m_debugDraw = c;
    };
    r.prototype.SetBroadPhase = function (c) {
      var a = this.m_contactManager.m_broadPhase;
      this.m_contactManager.m_broadPhase = c;
      for (var e = this.m_bodyList; e; e = e.m_next) for (var f = e.m_fixtureList; f; f = f.m_next) f.m_proxy = c.CreateProxy(a.GetFatAABB(f.m_proxy), f);
    };
    r.prototype.Validate = function () {
      this.m_contactManager.m_broadPhase.Validate();
    };
    r.prototype.GetProxyCount = function () {
      return this.m_contactManager.m_broadPhase.GetProxyCount();
    };
    r.prototype.CreateBody = function (c) {
      if (1 == this.IsLocked()) return null;
      c = new d(c, this);
      c.m_prev = null;
      if (c.m_next = this.m_bodyList) this.m_bodyList.m_prev = c;
      this.m_bodyList = c;
      ++this.m_bodyCount;
      return c;
    };
    r.prototype.DestroyBody = function (c) {
      if (1 != this.IsLocked()) {
        for (var a = c.m_jointList; a;) {
          var e = a;
          a = a.next;
          this.m_destructionListener && this.m_destructionListener.SayGoodbyeJoint(e.joint);
          this.DestroyJoint(e.joint);
        }
        for (a = c.m_controllerList; a;) e = a, a = a.nextController, e.controller.RemoveBody(c);
        for (a = c.m_contactList; a;) e = a, a = a.next, this.m_contactManager.Destroy(e.contact);
        c.m_contactList = null;
        for (a = c.m_fixtureList; a;) e = a, a = a.m_next, this.m_destructionListener && this.m_destructionListener.SayGoodbyeFixture(e), e.DestroyProxy(this.m_contactManager.m_broadPhase), e.Destroy();
        c.m_fixtureList = null;
        c.m_fixtureCount = 0;
        c.m_prev && (c.m_prev.m_next = c.m_next);
        c.m_next && (c.m_next.m_prev = c.m_prev);
        c == this.m_bodyList && (this.m_bodyList = c.m_next);
        --this.m_bodyCount;
      }
    };
    r.prototype.CreateJoint = function (c) {
      var a = A.Create(c, null);
      a.m_prev = null;
      if (a.m_next = this.m_jointList) this.m_jointList.m_prev = a;
      this.m_jointList = a;
      ++this.m_jointCount;
      a.m_edgeA.joint = a;
      a.m_edgeA.other = a.m_bodyB;
      a.m_edgeA.prev = null;
      if (a.m_edgeA.next = a.m_bodyA.m_jointList) a.m_bodyA.m_jointList.prev = a.m_edgeA;
      a.m_bodyA.m_jointList = a.m_edgeA;
      a.m_edgeB.joint = a;
      a.m_edgeB.other = a.m_bodyA;
      a.m_edgeB.prev = null;
      if (a.m_edgeB.next = a.m_bodyB.m_jointList) a.m_bodyB.m_jointList.prev = a.m_edgeB;
      a.m_bodyB.m_jointList = a.m_edgeB;
      var e = c.bodyA,
        f = c.bodyB;
      if (0 == c.collideConnected) for (c = f.GetContactList(); c;) c.other == e && c.contact.FlagForFiltering(), c = c.next;
      return a;
    };
    r.prototype.DestroyJoint = function (c) {
      var a = c.m_collideConnected;
      c.m_prev && (c.m_prev.m_next = c.m_next);
      c.m_next && (c.m_next.m_prev = c.m_prev);
      c == this.m_jointList && (this.m_jointList = c.m_next);
      var e = c.m_bodyA,
        f = c.m_bodyB;
      e.SetAwake(!0);
      f.SetAwake(!0);
      c.m_edgeA.prev && (c.m_edgeA.prev.next = c.m_edgeA.next);
      c.m_edgeA.next && (c.m_edgeA.next.prev = c.m_edgeA.prev);
      c.m_edgeA == e.m_jointList && (e.m_jointList = c.m_edgeA.next);
      c.m_edgeA.prev = null;
      c.m_edgeA.next = null;
      c.m_edgeB.prev && (c.m_edgeB.prev.next = c.m_edgeB.next);
      c.m_edgeB.next && (c.m_edgeB.next.prev = c.m_edgeB.prev);
      c.m_edgeB == f.m_jointList && (f.m_jointList = c.m_edgeB.next);
      c.m_edgeB.prev = null;
      c.m_edgeB.next = null;
      A.Destroy(c, null);
      --this.m_jointCount;
      if (0 == a) for (c = f.GetContactList(); c;) c.other == e && c.contact.FlagForFiltering(), c = c.next;
    };
    r.prototype.AddController = function (c) {
      c.m_next = this.m_controllerList;
      c.m_prev = null;
      this.m_controllerList = c;
      c.m_world = this;
      this.m_controllerCount++;
      return c;
    };
    r.prototype.RemoveController = function (c) {
      c.m_prev && (c.m_prev.m_next = c.m_next);
      c.m_next && (c.m_next.m_prev = c.m_prev);
      this.m_controllerList == c && (this.m_controllerList = c.m_next);
      this.m_controllerCount--;
    };
    r.prototype.CreateController = function (c) {
      if (c.m_world != this) throw Error("Controller can only be a member of one world");
      c.m_next = this.m_controllerList;
      c.m_prev = null;
      this.m_controllerList && (this.m_controllerList.m_prev = c);
      this.m_controllerList = c;
      ++this.m_controllerCount;
      c.m_world = this;
      return c;
    };
    r.prototype.DestroyController = function (c) {
      c.Clear();
      c.m_next && (c.m_next.m_prev = c.m_prev);
      c.m_prev && (c.m_prev.m_next = c.m_next);
      c == this.m_controllerList && (this.m_controllerList = c.m_next);
      --this.m_controllerCount;
    };
    r.prototype.SetWarmStarting = function (c) {
      r.m_warmStarting = c;
    };
    r.prototype.SetContinuousPhysics = function (c) {
      r.m_continuousPhysics = c;
    };
    r.prototype.GetBodyCount = function () {
      return this.m_bodyCount;
    };
    r.prototype.GetJointCount = function () {
      return this.m_jointCount;
    };
    r.prototype.GetContactCount = function () {
      return this.m_contactCount;
    };
    r.prototype.SetGravity = function (c) {
      this.m_gravity = c;
    };
    r.prototype.GetGravity = function () {
      return this.m_gravity;
    };
    r.prototype.GetGroundBody = function () {
      return this.m_groundBody;
    };
    r.prototype.Step = function (c, a, e) {
      void 0 === c && (c = 0);
      void 0 === a && (a = 0);
      void 0 === e && (e = 0);
      this.m_flags & r.e_newFixture && (this.m_contactManager.FindNewContacts(), this.m_flags &= ~r.e_newFixture);
      this.m_flags |= r.e_locked;
      var f = r.s_timestep2;
      f.dt = c;
      f.velocityIterations = a;
      f.positionIterations = e;
      f.inv_dt = 0 < c ? 1 / c : 0;
      f.dtRatio = this.m_inv_dt0 * c;
      f.warmStarting = r.m_warmStarting;
      this.m_contactManager.Collide();
      0 < f.dt && this.Solve(f);
      r.m_continuousPhysics && 0 < f.dt && this.SolveTOI(f);
      0 < f.dt && (this.m_inv_dt0 = f.inv_dt);
      this.m_flags &= ~r.e_locked;
    };
    r.prototype.ClearForces = function () {
      for (var c = this.m_bodyList; c; c = c.m_next) c.m_force.SetZero(), c.m_torque = 0;
    };
    r.prototype.DrawDebugData = function () {
      if (null != this.m_debugDraw) {
        this.m_debugDraw.m_sprite.graphics.clear();
        var c = this.m_debugDraw.GetFlags(),
          a,
          e;
        new m();
        new m();
        new m();
        new y();
        new y();
        new m();
        new m();
        new m();
        new m();
        var f = new p(0, 0, 0);
        if (c & C.e_shapeBit) for (a = this.m_bodyList; a; a = a.m_next) {
          var b = a.m_xf;
          for (e = a.GetFixtureList(); e; e = e.m_next) {
            var v = e.GetShape();
            0 == a.IsActive() ? f.Set(.5, .5, .3) : a.GetType() == d.b2_staticBody ? f.Set(.5, .9, .5) : a.GetType() == d.b2_kinematicBody ? f.Set(.5, .5, .9) : 0 == a.IsAwake() ? f.Set(.6, .6, .6) : f.Set(.9, .7, .7);
            this.DrawShape(v, b, f);
          }
        }
        if (c & C.e_jointBit) for (a = this.m_jointList; a; a = a.m_next) this.DrawJoint(a);
        if (c & C.e_controllerBit) for (a = this.m_controllerList; a; a = a.m_next) a.Draw(this.m_debugDraw);
        if (c & C.e_pairBit) for (f.Set(.3, .9, .9), a = this.m_contactManager.m_contactList; a; a = a.GetNext()) v = a.GetFixtureA(), e = a.GetFixtureB(), v = v.GetAABB().GetCenter(), e = e.GetAABB().GetCenter(), this.m_debugDraw.DrawSegment(v, e, f);
        if (c & C.e_aabbBit) for (v = this.m_contactManager.m_broadPhase, b = [new m(), new m(), new m(), new m()], a = this.m_bodyList; a; a = a.GetNext()) if (0 != a.IsActive()) for (e = a.GetFixtureList(); e; e = e.GetNext()) {
          var A = v.GetFatAABB(e.m_proxy);
          b[0].Set(A.lowerBound.x, A.lowerBound.y);
          b[1].Set(A.upperBound.x, A.lowerBound.y);
          b[2].Set(A.upperBound.x, A.upperBound.y);
          b[3].Set(A.lowerBound.x, A.upperBound.y);
          this.m_debugDraw.DrawPolygon(b, 4, f);
        }
        if (c & C.e_centerOfMassBit) for (a = this.m_bodyList; a; a = a.m_next) b = r.s_xf, b.R = a.m_xf.R, b.position = a.GetWorldCenter(), this.m_debugDraw.DrawTransform(b);
      }
    };
    r.prototype.QueryAABB = function (c, a) {
      var e = this.m_contactManager.m_broadPhase;
      e.Query(function (a) {
        return c(e.GetUserData(a));
      }, a);
    };
    r.prototype.QueryShape = function (c, a, e) {
      void 0 === e && (e = null);
      null == e && (e = new n(), e.SetIdentity());
      var f = this.m_contactManager.m_broadPhase,
        b = new y();
      a.ComputeAABB(b, e);
      f.Query(function (b) {
        b = f.GetUserData(b) instanceof M ? f.GetUserData(b) : null;
        return T.TestOverlap(a, e, b.GetShape(), b.GetBody().GetTransform()) ? c(b) : !0;
      }, b);
    };
    r.prototype.QueryPoint = function (c, a) {
      var e = this.m_contactManager.m_broadPhase,
        f = new y();
      f.lowerBound.Set(a.x - g.b2_linearSlop, a.y - g.b2_linearSlop);
      f.upperBound.Set(a.x + g.b2_linearSlop, a.y + g.b2_linearSlop);
      e.Query(function (f) {
        f = e.GetUserData(f) instanceof M ? e.GetUserData(f) : null;
        return f.TestPoint(a) ? c(f) : !0;
      }, f);
    };
    r.prototype.RayCast = function (c, a, e) {
      var f = this.m_contactManager.m_broadPhase,
        b = new L(),
        l = new O(a, e);
      f.RayCast(function (l, r) {
        r = f.GetUserData(r);
        r = r instanceof M ? r : null;
        if (r.RayCast(b, l)) {
          l = b.fraction;
          var v = new m((1 - l) * a.x + l * e.x, (1 - l) * a.y + l * e.y);
          return c(r, v, b.normal, l);
        }
        return l.maxFraction;
      }, l);
    };
    r.prototype.RayCastOne = function (c, a) {
      var e;
      this.RayCast(function (c, a, f, b) {
        void 0 === b && (b = 0);
        e = c;
        return b;
      }, c, a);
      return e;
    };
    r.prototype.RayCastAll = function (c, a) {
      var e = new D();
      this.RayCast(function (c) {
        e[e.length] = c;
        return 1;
      }, c, a);
      return e;
    };
    r.prototype.GetBodyList = function () {
      return this.m_bodyList;
    };
    r.prototype.GetJointList = function () {
      return this.m_jointList;
    };
    r.prototype.GetContactList = function () {
      return this.m_contactList;
    };
    r.prototype.IsLocked = function () {
      return 0 < (this.m_flags & r.e_locked);
    };
    r.prototype.Solve = function (c) {
      for (var a, e = this.m_controllerList; e; e = e.m_next) e.Step(c);
      e = this.m_island;
      e.Initialize(this.m_bodyCount, this.m_contactCount, this.m_jointCount, null, this.m_contactManager.m_contactListener, this.m_contactSolver);
      for (a = this.m_bodyList; a; a = a.m_next) a.m_flags &= ~d.e_islandFlag;
      for (var f = this.m_contactList; f; f = f.m_next) f.m_flags &= ~F.e_islandFlag;
      for (f = this.m_jointList; f; f = f.m_next) f.m_islandFlag = !1;
      parseInt(this.m_bodyCount);
      f = this.s_stack;
      for (var b = this.m_bodyList; b; b = b.m_next) if (!(b.m_flags & d.e_islandFlag) && 0 != b.IsAwake() && 0 != b.IsActive() && b.GetType() != d.b2_staticBody) {
        e.Clear();
        var r = 0;
        f[r++] = b;
        for (b.m_flags |= d.e_islandFlag; 0 < r;) if (a = f[--r], e.AddBody(a), 0 == a.IsAwake() && a.SetAwake(!0), a.GetType() != d.b2_staticBody) {
          for (var v, A = a.m_contactList; A; A = A.next) A.contact.m_flags & F.e_islandFlag || 1 == A.contact.IsSensor() || 0 == A.contact.IsEnabled() || 0 == A.contact.IsTouching() || (e.AddContact(A.contact), A.contact.m_flags |= F.e_islandFlag, v = A.other, v.m_flags & d.e_islandFlag || (f[r++] = v, v.m_flags |= d.e_islandFlag));
          for (a = a.m_jointList; a; a = a.next) 1 != a.joint.m_islandFlag && (v = a.other, 0 != v.IsActive() && (e.AddJoint(a.joint), a.joint.m_islandFlag = !0, v.m_flags & d.e_islandFlag || (f[r++] = v, v.m_flags |= d.e_islandFlag)));
        }
        e.Solve(c, this.m_gravity, this.m_allowSleep);
        for (r = 0; r < e.m_bodyCount; ++r) a = e.m_bodies[r], a.GetType() == d.b2_staticBody && (a.m_flags &= ~d.e_islandFlag);
      }
      for (r = 0; r < f.length && f[r]; ++r) f[r] = null;
      for (a = this.m_bodyList; a; a = a.m_next) 0 != a.IsAwake() && 0 != a.IsActive() && a.GetType() != d.b2_staticBody && a.SynchronizeFixtures();
      this.m_contactManager.FindNewContacts();
    };
    r.prototype.SolveTOI = function (c) {
      var a,
        e,
        f = this.m_island;
      f.Initialize(this.m_bodyCount, g.b2_maxTOIContactsPerIsland, g.b2_maxTOIJointsPerIsland, null, this.m_contactManager.m_contactListener, this.m_contactSolver);
      var b = r.s_queue;
      for (a = this.m_bodyList; a; a = a.m_next) a.m_flags &= ~d.e_islandFlag, a.m_sweep.t0 = 0;
      for (e = this.m_contactList; e; e = e.m_next) e.m_flags &= ~(F.e_toiFlag | F.e_islandFlag);
      for (e = this.m_jointList; e; e = e.m_next) e.m_islandFlag = !1;
      for (;;) {
        var v = null,
          A = 1;
        for (e = this.m_contactList; e; e = e.m_next) if (1 != e.IsSensor() && 0 != e.IsEnabled() && 0 != e.IsContinuous()) {
          if (e.m_flags & F.e_toiFlag) a = e.m_toi;else {
            a = e.m_fixtureA;
            var m = e.m_fixtureB;
            a = a.m_body;
            m = m.m_body;
            if (!(a.GetType() == d.b2_dynamicBody && 0 != a.IsAwake() || m.GetType() == d.b2_dynamicBody && 0 != m.IsAwake())) continue;
            var K = a.m_sweep.t0;
            a.m_sweep.t0 < m.m_sweep.t0 ? (K = m.m_sweep.t0, a.m_sweep.Advance(K)) : m.m_sweep.t0 < a.m_sweep.t0 && (K = a.m_sweep.t0, m.m_sweep.Advance(K));
            a = e.ComputeTOI(a.m_sweep, m.m_sweep);
            g.b2Assert(0 <= a && 1 >= a);
            0 < a && 1 > a && (a = (1 - a) * K + a, 1 < a && (a = 1));
            e.m_toi = a;
            e.m_flags |= F.e_toiFlag;
          }
          Number.MIN_VALUE < a && a < A && (v = e, A = a);
        }
        if (null == v || 1 - 100 * Number.MIN_VALUE < A) break;
        a = v.m_fixtureA;
        m = v.m_fixtureB;
        a = a.m_body;
        m = m.m_body;
        r.s_backupA.Set(a.m_sweep);
        r.s_backupB.Set(m.m_sweep);
        a.Advance(A);
        m.Advance(A);
        v.Update(this.m_contactManager.m_contactListener);
        v.m_flags &= ~F.e_toiFlag;
        if (1 == v.IsSensor() || 0 == v.IsEnabled()) a.m_sweep.Set(r.s_backupA), m.m_sweep.Set(r.s_backupB), a.SynchronizeTransform(), m.SynchronizeTransform();else if (0 != v.IsTouching()) {
          a.GetType() != d.b2_dynamicBody && (a = m);
          f.Clear();
          v = e = 0;
          b[e + v++] = a;
          for (a.m_flags |= d.e_islandFlag; 0 < v;) if (a = b[e++], --v, f.AddBody(a), 0 == a.IsAwake() && a.SetAwake(!0), a.GetType() == d.b2_dynamicBody) {
            for (m = a.m_contactList; m && f.m_contactCount != f.m_contactCapacity; m = m.next) m.contact.m_flags & F.e_islandFlag || 1 == m.contact.IsSensor() || 0 == m.contact.IsEnabled() || 0 == m.contact.IsTouching() || (f.AddContact(m.contact), m.contact.m_flags |= F.e_islandFlag, K = m.other, K.m_flags & d.e_islandFlag || (K.GetType() != d.b2_staticBody && (K.Advance(A), K.SetAwake(!0)), b[e + v] = K, ++v, K.m_flags |= d.e_islandFlag));
            for (a = a.m_jointList; a; a = a.next) f.m_jointCount != f.m_jointCapacity && 1 != a.joint.m_islandFlag && (K = a.other, 0 != K.IsActive() && (f.AddJoint(a.joint), a.joint.m_islandFlag = !0, K.m_flags & d.e_islandFlag || (K.GetType() != d.b2_staticBody && (K.Advance(A), K.SetAwake(!0)), b[e + v] = K, ++v, K.m_flags |= d.e_islandFlag)));
          }
          e = r.s_timestep;
          e.warmStarting = !1;
          e.dt = (1 - A) * c.dt;
          e.inv_dt = 1 / e.dt;
          e.dtRatio = 0;
          e.velocityIterations = c.velocityIterations;
          e.positionIterations = c.positionIterations;
          f.SolveTOI(e);
          for (A = 0; A < f.m_bodyCount; ++A) if (a = f.m_bodies[A], a.m_flags &= ~d.e_islandFlag, 0 != a.IsAwake() && a.GetType() == d.b2_dynamicBody) for (a.SynchronizeFixtures(), m = a.m_contactList; m; m = m.next) m.contact.m_flags &= ~F.e_toiFlag;
          for (A = 0; A < f.m_contactCount; ++A) e = f.m_contacts[A], e.m_flags &= ~(F.e_toiFlag | F.e_islandFlag);
          for (A = 0; A < f.m_jointCount; ++A) e = f.m_joints[A], e.m_islandFlag = !1;
          this.m_contactManager.FindNewContacts();
        }
      }
    };
    r.prototype.DrawJoint = function (a) {
      var c = a.GetBodyA(),
        e = a.GetBodyB(),
        f = c.m_xf.position,
        b = e.m_xf.position,
        v = a.GetAnchorA(),
        d = a.GetAnchorB(),
        g = r.s_jointColor;
      switch (a.m_type) {
        case A.e_distanceJoint:
          this.m_debugDraw.DrawSegment(v, d, g);
          break;
        case A.e_pulleyJoint:
          c = a instanceof K ? a : null;
          a = c.GetGroundAnchorA();
          c = c.GetGroundAnchorB();
          this.m_debugDraw.DrawSegment(a, v, g);
          this.m_debugDraw.DrawSegment(c, d, g);
          this.m_debugDraw.DrawSegment(a, c, g);
          break;
        case A.e_mouseJoint:
          this.m_debugDraw.DrawSegment(v, d, g);
          break;
        default:
          c != this.m_groundBody && this.m_debugDraw.DrawSegment(f, v, g), this.m_debugDraw.DrawSegment(v, d, g), e != this.m_groundBody && this.m_debugDraw.DrawSegment(b, d, g);
      }
    };
    r.prototype.DrawShape = function (c, e, f) {
      switch (c.m_type) {
        case T.e_circleShape:
          c = c instanceof z ? c : null;
          var b = a.MulX(e, c.m_p);
          this.m_debugDraw.DrawSolidCircle(b, c.m_radius, e.R.col1, f);
          break;
        case T.e_polygonShape:
          b = c instanceof S ? c : null;
          c = parseInt(b.GetVertexCount());
          var r = b.GetVertices(),
            v = new D(c);
          for (b = 0; b < c; ++b) v[b] = a.MulX(e, r[b]);
          this.m_debugDraw.DrawSolidPolygon(v, c, f);
          break;
        case T.e_edgeShape:
          c = c instanceof B ? c : null, this.m_debugDraw.DrawSegment(a.MulX(e, c.GetVertex1()), a.MulX(e, c.GetVertex2()), f);
      }
    };
    k.postDefs.push(function () {
      k.Dynamics.b2World.s_timestep2 = new e();
      k.Dynamics.b2World.s_xf = new n();
      k.Dynamics.b2World.s_backupA = new b();
      k.Dynamics.b2World.s_backupB = new b();
      k.Dynamics.b2World.s_timestep = new e();
      k.Dynamics.b2World.s_queue = new D();
      k.Dynamics.b2World.s_jointColor = new p(.5, .8, .8);
      k.Dynamics.b2World.e_newFixture = 1;
      k.Dynamics.b2World.e_locked = 2;
    });
  })();
  (function () {
    var a = k.Collision.Shapes.b2CircleShape,
      b = k.Collision.Shapes.b2EdgeShape,
      n = k.Collision.Shapes.b2PolygonShape,
      m = k.Collision.Shapes.b2Shape,
      p = k.Dynamics.Contacts.b2CircleContact,
      g = k.Dynamics.Contacts.b2Contact,
      y = k.Dynamics.Contacts.b2ContactConstraint,
      h = k.Dynamics.Contacts.b2ContactConstraintPoint,
      w = k.Dynamics.Contacts.b2ContactEdge,
      O = k.Dynamics.Contacts.b2ContactFactory,
      L = k.Dynamics.Contacts.b2ContactRegister,
      z = k.Dynamics.Contacts.b2ContactResult,
      B = k.Dynamics.Contacts.b2ContactSolver,
      x = k.Dynamics.Contacts.b2EdgeAndCircleContact,
      S = k.Dynamics.Contacts.b2NullContact,
      T = k.Dynamics.Contacts.b2PolyAndCircleContact,
      d = k.Dynamics.Contacts.b2PolyAndEdgeContact,
      P = k.Dynamics.Contacts.b2PolygonContact,
      G = k.Dynamics.Contacts.b2PositionSolverManifold,
      J = k.Dynamics.b2Body,
      H = k.Dynamics.b2TimeStep,
      Q = k.Common.b2Settings,
      C = k.Common.Math.b2Mat22,
      V = k.Common.Math.b2Math,
      I = k.Common.Math.b2Vec2,
      M = k.Collision.b2Collision,
      W = k.Collision.b2ContactID,
      R = k.Collision.b2Manifold,
      e = k.Collision.b2TimeOfImpact,
      r = k.Collision.b2TOIInput,
      F = k.Collision.b2WorldManifold;
    k.inherit(p, k.Dynamics.Contacts.b2Contact);
    p.prototype.__super = k.Dynamics.Contacts.b2Contact.prototype;
    p.b2CircleContact = function () {
      k.Dynamics.Contacts.b2Contact.b2Contact.apply(this, arguments);
    };
    p.Create = function () {
      return new p();
    };
    p.Destroy = function () {};
    p.prototype.Reset = function (a, e) {
      this.__super.Reset.call(this, a, e);
    };
    p.prototype.Evaluate = function () {
      var e = this.m_fixtureA.GetBody(),
        b = this.m_fixtureB.GetBody();
      M.CollideCircles(this.m_manifold, this.m_fixtureA.GetShape() instanceof a ? this.m_fixtureA.GetShape() : null, e.m_xf, this.m_fixtureB.GetShape() instanceof a ? this.m_fixtureB.GetShape() : null, b.m_xf);
    };
    g.b2Contact = function () {
      this.m_nodeA = new w();
      this.m_nodeB = new w();
      this.m_manifold = new R();
      this.m_oldManifold = new R();
    };
    g.prototype.GetManifold = function () {
      return this.m_manifold;
    };
    g.prototype.GetWorldManifold = function (a) {
      var e = this.m_fixtureA.GetBody(),
        f = this.m_fixtureB.GetBody(),
        b = this.m_fixtureA.GetShape(),
        c = this.m_fixtureB.GetShape();
      a.Initialize(this.m_manifold, e.GetTransform(), b.m_radius, f.GetTransform(), c.m_radius);
    };
    g.prototype.IsTouching = function () {
      return (this.m_flags & g.e_touchingFlag) == g.e_touchingFlag;
    };
    g.prototype.IsContinuous = function () {
      return (this.m_flags & g.e_continuousFlag) == g.e_continuousFlag;
    };
    g.prototype.SetSensor = function (a) {
      this.m_flags = a ? this.m_flags | g.e_sensorFlag : this.m_flags & ~g.e_sensorFlag;
    };
    g.prototype.IsSensor = function () {
      return (this.m_flags & g.e_sensorFlag) == g.e_sensorFlag;
    };
    g.prototype.SetEnabled = function (a) {
      this.m_flags = a ? this.m_flags | g.e_enabledFlag : this.m_flags & ~g.e_enabledFlag;
    };
    g.prototype.IsEnabled = function () {
      return (this.m_flags & g.e_enabledFlag) == g.e_enabledFlag;
    };
    g.prototype.GetNext = function () {
      return this.m_next;
    };
    g.prototype.GetFixtureA = function () {
      return this.m_fixtureA;
    };
    g.prototype.GetFixtureB = function () {
      return this.m_fixtureB;
    };
    g.prototype.FlagForFiltering = function () {
      this.m_flags |= g.e_filterFlag;
    };
    g.prototype.b2Contact = function () {};
    g.prototype.Reset = function (a, e) {
      void 0 === a && (a = null);
      void 0 === e && (e = null);
      this.m_flags = g.e_enabledFlag;
      if (a && e) {
        if (a.IsSensor() || e.IsSensor()) this.m_flags |= g.e_sensorFlag;
        var f = a.GetBody(),
          b = e.GetBody();
        if (f.GetType() != J.b2_dynamicBody || f.IsBullet() || b.GetType() != J.b2_dynamicBody || b.IsBullet()) this.m_flags |= g.e_continuousFlag;
        this.m_fixtureA = a;
        this.m_fixtureB = e;
        this.m_manifold.m_pointCount = 0;
        this.m_next = this.m_prev = null;
        this.m_nodeA.contact = null;
        this.m_nodeA.prev = null;
        this.m_nodeA.next = null;
        this.m_nodeA.other = null;
        this.m_nodeB.contact = null;
        this.m_nodeB.prev = null;
        this.m_nodeB.next = null;
        this.m_nodeB.other = null;
      } else this.m_fixtureB = this.m_fixtureA = null;
    };
    g.prototype.Update = function (a) {
      var e = this.m_oldManifold;
      this.m_oldManifold = this.m_manifold;
      this.m_manifold = e;
      this.m_flags |= g.e_enabledFlag;
      var f = !1;
      e = (this.m_flags & g.e_touchingFlag) == g.e_touchingFlag;
      var b = this.m_fixtureA.m_body,
        c = this.m_fixtureB.m_body,
        r = this.m_fixtureA.m_aabb.TestOverlap(this.m_fixtureB.m_aabb);
      if (this.m_flags & g.e_sensorFlag) r && (f = this.m_fixtureA.GetShape(), r = this.m_fixtureB.GetShape(), b = b.GetTransform(), c = c.GetTransform(), f = m.TestOverlap(f, b, r, c)), this.m_manifold.m_pointCount = 0;else {
        b.GetType() != J.b2_dynamicBody || b.IsBullet() || c.GetType() != J.b2_dynamicBody || c.IsBullet() ? this.m_flags |= g.e_continuousFlag : this.m_flags &= ~g.e_continuousFlag;
        if (r) for (this.Evaluate(), f = 0 < this.m_manifold.m_pointCount, r = 0; r < this.m_manifold.m_pointCount; ++r) {
          var d = this.m_manifold.m_points[r];
          d.m_normalImpulse = 0;
          d.m_tangentImpulse = 0;
          for (var q = d.m_id, F = 0; F < this.m_oldManifold.m_pointCount; ++F) {
            var n = this.m_oldManifold.m_points[F];
            if (n.m_id.key == q.key) {
              d.m_normalImpulse = n.m_normalImpulse;
              d.m_tangentImpulse = n.m_tangentImpulse;
              break;
            }
          }
        } else this.m_manifold.m_pointCount = 0;
        f != e && (b.SetAwake(!0), c.SetAwake(!0));
      }
      this.m_flags = f ? this.m_flags | g.e_touchingFlag : this.m_flags & ~g.e_touchingFlag;
      0 == e && 1 == f && a.BeginContact(this);
      1 == e && 0 == f && a.EndContact(this);
      0 == (this.m_flags & g.e_sensorFlag) && a.PreSolve(this, this.m_oldManifold);
    };
    g.prototype.Evaluate = function () {};
    g.prototype.ComputeTOI = function (a, b) {
      g.s_input.proxyA.Set(this.m_fixtureA.GetShape());
      g.s_input.proxyB.Set(this.m_fixtureB.GetShape());
      g.s_input.sweepA = a;
      g.s_input.sweepB = b;
      g.s_input.tolerance = Q.b2_linearSlop;
      return e.TimeOfImpact(g.s_input);
    };
    k.postDefs.push(function () {
      k.Dynamics.Contacts.b2Contact.e_sensorFlag = 1;
      k.Dynamics.Contacts.b2Contact.e_continuousFlag = 2;
      k.Dynamics.Contacts.b2Contact.e_islandFlag = 4;
      k.Dynamics.Contacts.b2Contact.e_toiFlag = 8;
      k.Dynamics.Contacts.b2Contact.e_touchingFlag = 16;
      k.Dynamics.Contacts.b2Contact.e_enabledFlag = 32;
      k.Dynamics.Contacts.b2Contact.e_filterFlag = 64;
      k.Dynamics.Contacts.b2Contact.s_input = new r();
    });
    y.b2ContactConstraint = function () {
      this.localPlaneNormal = new I();
      this.localPoint = new I();
      this.normal = new I();
      this.normalMass = new C();
      this.K = new C();
    };
    y.prototype.b2ContactConstraint = function () {
      this.points = new D(Q.b2_maxManifoldPoints);
      for (var a = 0; a < Q.b2_maxManifoldPoints; a++) this.points[a] = new h();
    };
    h.b2ContactConstraintPoint = function () {
      this.localPoint = new I();
      this.rA = new I();
      this.rB = new I();
    };
    w.b2ContactEdge = function () {};
    O.b2ContactFactory = function () {};
    O.prototype.b2ContactFactory = function (a) {
      this.m_allocator = a;
      this.InitializeRegisters();
    };
    O.prototype.AddType = function (a, e, b, r) {
      void 0 === b && (b = 0);
      void 0 === r && (r = 0);
      this.m_registers[b][r].createFcn = a;
      this.m_registers[b][r].destroyFcn = e;
      this.m_registers[b][r].primary = !0;
      b != r && (this.m_registers[r][b].createFcn = a, this.m_registers[r][b].destroyFcn = e, this.m_registers[r][b].primary = !1);
    };
    O.prototype.InitializeRegisters = function () {
      this.m_registers = new D(m.e_shapeTypeCount);
      for (var a = 0; a < m.e_shapeTypeCount; a++) {
        this.m_registers[a] = new D(m.e_shapeTypeCount);
        for (var e = 0; e < m.e_shapeTypeCount; e++) this.m_registers[a][e] = new L();
      }
      this.AddType(p.Create, p.Destroy, m.e_circleShape, m.e_circleShape);
      this.AddType(T.Create, T.Destroy, m.e_polygonShape, m.e_circleShape);
      this.AddType(P.Create, P.Destroy, m.e_polygonShape, m.e_polygonShape);
      this.AddType(x.Create, x.Destroy, m.e_edgeShape, m.e_circleShape);
      this.AddType(d.Create, d.Destroy, m.e_polygonShape, m.e_edgeShape);
    };
    O.prototype.Create = function (a, e) {
      var b = parseInt(a.GetType()),
        f = parseInt(e.GetType());
      b = this.m_registers[b][f];
      if (b.pool) return f = b.pool, b.pool = f.m_next, b.poolCount--, f.Reset(a, e), f;
      f = b.createFcn;
      return null != f ? (b.primary ? (f = f(this.m_allocator), f.Reset(a, e)) : (f = f(this.m_allocator), f.Reset(e, a)), f) : null;
    };
    O.prototype.Destroy = function (a) {
      0 < a.m_manifold.m_pointCount && (a.m_fixtureA.m_body.SetAwake(!0), a.m_fixtureB.m_body.SetAwake(!0));
      var e = parseInt(a.m_fixtureA.GetType()),
        b = parseInt(a.m_fixtureB.GetType());
      e = this.m_registers[e][b];
      e.poolCount++;
      a.m_next = e.pool;
      e.pool = a;
      e = e.destroyFcn;
      e(a, this.m_allocator);
    };
    L.b2ContactRegister = function () {};
    z.b2ContactResult = function () {
      this.position = new I();
      this.normal = new I();
      this.id = new W();
    };
    B.b2ContactSolver = function () {
      this.m_step = new H();
      this.m_constraints = new D();
    };
    B.prototype.b2ContactSolver = function () {};
    B.prototype.Initialize = function (a, e, b, r) {
      void 0 === b && (b = 0);
      this.m_step.Set(a);
      this.m_allocator = r;
      for (this.m_constraintCount = b; this.m_constraints.length < this.m_constraintCount;) this.m_constraints[this.m_constraints.length] = new y();
      for (a = 0; a < b; ++a) {
        var c = e[a];
        r = c.m_fixtureA;
        var f = c.m_fixtureB,
          v = r.m_shape.m_radius,
          d = f.m_shape.m_radius,
          A = r.m_body,
          g = f.m_body,
          m = c.GetManifold(),
          F = Q.b2MixFriction(r.GetFriction(), f.GetFriction()),
          n = Q.b2MixRestitution(r.GetRestitution(), f.GetRestitution()),
          h = A.m_linearVelocity.x,
          p = A.m_linearVelocity.y,
          K = g.m_linearVelocity.x,
          x = g.m_linearVelocity.y,
          w = A.m_angularVelocity,
          z = g.m_angularVelocity;
        Q.b2Assert(0 < m.m_pointCount);
        B.s_worldManifold.Initialize(m, A.m_xf, v, g.m_xf, d);
        f = B.s_worldManifold.m_normal.x;
        c = B.s_worldManifold.m_normal.y;
        r = this.m_constraints[a];
        r.bodyA = A;
        r.bodyB = g;
        r.manifold = m;
        r.normal.x = f;
        r.normal.y = c;
        r.pointCount = m.m_pointCount;
        r.friction = F;
        r.restitution = n;
        r.localPlaneNormal.x = m.m_localPlaneNormal.x;
        r.localPlaneNormal.y = m.m_localPlaneNormal.y;
        r.localPoint.x = m.m_localPoint.x;
        r.localPoint.y = m.m_localPoint.y;
        r.radius = v + d;
        r.type = m.m_type;
        for (v = 0; v < r.pointCount; ++v) {
          F = m.m_points[v];
          d = r.points[v];
          d.normalImpulse = F.m_normalImpulse;
          d.tangentImpulse = F.m_tangentImpulse;
          d.localPoint.SetV(F.m_localPoint);
          F = d.rA.x = B.s_worldManifold.m_points[v].x - A.m_sweep.c.x;
          n = d.rA.y = B.s_worldManifold.m_points[v].y - A.m_sweep.c.y;
          var G = d.rB.x = B.s_worldManifold.m_points[v].x - g.m_sweep.c.x,
            C = d.rB.y = B.s_worldManifold.m_points[v].y - g.m_sweep.c.y,
            H = F * c - n * f,
            J = G * c - C * f;
          H *= H;
          J *= J;
          d.normalMass = 1 / (A.m_invMass + g.m_invMass + A.m_invI * H + g.m_invI * J);
          var I = A.m_mass * A.m_invMass + g.m_mass * g.m_invMass;
          I += A.m_mass * A.m_invI * H + g.m_mass * g.m_invI * J;
          d.equalizedMass = 1 / I;
          J = c;
          I = -f;
          H = F * I - n * J;
          J = G * I - C * J;
          H *= H;
          J *= J;
          d.tangentMass = 1 / (A.m_invMass + g.m_invMass + A.m_invI * H + g.m_invI * J);
          d.velocityBias = 0;
          F = r.normal.x * (K + -z * C - h - -w * n) + r.normal.y * (x + z * G - p - w * F);
          F < -Q.b2_velocityThreshold && (d.velocityBias += -r.restitution * F);
        }
        2 == r.pointCount && (x = r.points[0], K = r.points[1], m = A.m_invMass, A = A.m_invI, h = g.m_invMass, g = g.m_invI, p = x.rA.x * c - x.rA.y * f, x = x.rB.x * c - x.rB.y * f, w = K.rA.x * c - K.rA.y * f, K = K.rB.x * c - K.rB.y * f, f = m + h + A * p * p + g * x * x, c = m + h + A * w * w + g * K * K, g = m + h + A * p * w + g * x * K, f * f < 100 * (f * c - g * g) ? (r.K.col1.Set(f, g), r.K.col2.Set(g, c), r.K.GetInverse(r.normalMass)) : r.pointCount = 1);
      }
    };
    B.prototype.InitVelocityConstraints = function (a) {
      for (var e = 0; e < this.m_constraintCount; ++e) {
        var b = this.m_constraints[e],
          f = b.bodyA,
          c = b.bodyB,
          r = f.m_invMass,
          d = f.m_invI,
          g = c.m_invMass,
          m = c.m_invI,
          F = b.normal.x,
          n = b.normal.y,
          h = n,
          p = -F,
          x;
        if (a.warmStarting) {
          var B = b.pointCount;
          for (x = 0; x < B; ++x) {
            var w = b.points[x];
            w.normalImpulse *= a.dtRatio;
            w.tangentImpulse *= a.dtRatio;
            var z = w.normalImpulse * F + w.tangentImpulse * h,
              y = w.normalImpulse * n + w.tangentImpulse * p;
            f.m_angularVelocity -= d * (w.rA.x * y - w.rA.y * z);
            f.m_linearVelocity.x -= r * z;
            f.m_linearVelocity.y -= r * y;
            c.m_angularVelocity += m * (w.rB.x * y - w.rB.y * z);
            c.m_linearVelocity.x += g * z;
            c.m_linearVelocity.y += g * y;
          }
        } else for (B = b.pointCount, x = 0; x < B; ++x) f = b.points[x], f.normalImpulse = 0, f.tangentImpulse = 0;
      }
    };
    B.prototype.SolveVelocityConstraints = function () {
      for (var a, e, b, r, c, l, d, g, m, F, n = 0; n < this.m_constraintCount; ++n) {
        c = this.m_constraints[n];
        var h = c.bodyA,
          p = c.bodyB,
          x = h.m_angularVelocity,
          w = p.m_angularVelocity,
          B = h.m_linearVelocity,
          z = p.m_linearVelocity,
          y = h.m_invMass,
          G = h.m_invI,
          C = p.m_invMass,
          J = p.m_invI;
        g = c.normal.x;
        var H = m = c.normal.y;
        F = -g;
        d = c.friction;
        for (a = 0; a < c.pointCount; a++) e = c.points[a], b = z.x - w * e.rB.y - B.x + x * e.rA.y, r = z.y + w * e.rB.x - B.y - x * e.rA.x, b = b * H + r * F, b = e.tangentMass * -b, r = d * e.normalImpulse, r = V.Clamp(e.tangentImpulse + b, -r, r), b = r - e.tangentImpulse, l = b * H, b *= F, B.x -= y * l, B.y -= y * b, x -= G * (e.rA.x * b - e.rA.y * l), z.x += C * l, z.y += C * b, w += J * (e.rB.x * b - e.rB.y * l), e.tangentImpulse = r;
        parseInt(c.pointCount);
        if (1 == c.pointCount) e = c.points[0], b = z.x + -w * e.rB.y - B.x - -x * e.rA.y, r = z.y + w * e.rB.x - B.y - x * e.rA.x, c = b * g + r * m, b = -e.normalMass * (c - e.velocityBias), r = e.normalImpulse + b, r = 0 < r ? r : 0, b = r - e.normalImpulse, l = b * g, b *= m, B.x -= y * l, B.y -= y * b, x -= G * (e.rA.x * b - e.rA.y * l), z.x += C * l, z.y += C * b, w += J * (e.rB.x * b - e.rB.y * l), e.normalImpulse = r;else {
          e = c.points[0];
          a = c.points[1];
          b = e.normalImpulse;
          d = a.normalImpulse;
          var I = (z.x - w * e.rB.y - B.x + x * e.rA.y) * g + (z.y + w * e.rB.x - B.y - x * e.rA.x) * m,
            S = (z.x - w * a.rB.y - B.x + x * a.rA.y) * g + (z.y + w * a.rB.x - B.y - x * a.rA.x) * m;
          r = I - e.velocityBias;
          l = S - a.velocityBias;
          F = c.K;
          r -= F.col1.x * b + F.col2.x * d;
          for (l -= F.col1.y * b + F.col2.y * d;;) {
            F = c.normalMass;
            H = -(F.col1.x * r + F.col2.x * l);
            F = -(F.col1.y * r + F.col2.y * l);
            if (0 <= H && 0 <= F) {
              b = H - b;
              d = F - d;
              c = b * g;
              b *= m;
              g *= d;
              m *= d;
              B.x -= y * (c + g);
              B.y -= y * (b + m);
              x -= G * (e.rA.x * b - e.rA.y * c + a.rA.x * m - a.rA.y * g);
              z.x += C * (c + g);
              z.y += C * (b + m);
              w += J * (e.rB.x * b - e.rB.y * c + a.rB.x * m - a.rB.y * g);
              e.normalImpulse = H;
              a.normalImpulse = F;
              break;
            }
            H = -e.normalMass * r;
            F = 0;
            S = c.K.col1.y * H + l;
            if (0 <= H && 0 <= S) {
              b = H - b;
              d = F - d;
              c = b * g;
              b *= m;
              g *= d;
              m *= d;
              B.x -= y * (c + g);
              B.y -= y * (b + m);
              x -= G * (e.rA.x * b - e.rA.y * c + a.rA.x * m - a.rA.y * g);
              z.x += C * (c + g);
              z.y += C * (b + m);
              w += J * (e.rB.x * b - e.rB.y * c + a.rB.x * m - a.rB.y * g);
              e.normalImpulse = H;
              a.normalImpulse = F;
              break;
            }
            H = 0;
            F = -a.normalMass * l;
            I = c.K.col2.x * F + r;
            if (0 <= F && 0 <= I) {
              b = H - b;
              d = F - d;
              c = b * g;
              b *= m;
              g *= d;
              m *= d;
              B.x -= y * (c + g);
              B.y -= y * (b + m);
              x -= G * (e.rA.x * b - e.rA.y * c + a.rA.x * m - a.rA.y * g);
              z.x += C * (c + g);
              z.y += C * (b + m);
              w += J * (e.rB.x * b - e.rB.y * c + a.rB.x * m - a.rB.y * g);
              e.normalImpulse = H;
              a.normalImpulse = F;
              break;
            }
            F = H = 0;
            I = r;
            S = l;
            if (0 <= I && 0 <= S) {
              b = H - b;
              d = F - d;
              c = b * g;
              b *= m;
              g *= d;
              m *= d;
              B.x -= y * (c + g);
              B.y -= y * (b + m);
              x -= G * (e.rA.x * b - e.rA.y * c + a.rA.x * m - a.rA.y * g);
              z.x += C * (c + g);
              z.y += C * (b + m);
              w += J * (e.rB.x * b - e.rB.y * c + a.rB.x * m - a.rB.y * g);
              e.normalImpulse = H;
              a.normalImpulse = F;
              break;
            }
            break;
          }
        }
        h.m_angularVelocity = x;
        p.m_angularVelocity = w;
      }
    };
    B.prototype.FinalizeVelocityConstraints = function () {
      for (var a = 0; a < this.m_constraintCount; ++a) for (var e = this.m_constraints[a], b = e.manifold, r = 0; r < e.pointCount; ++r) {
        var c = b.m_points[r],
          d = e.points[r];
        c.m_normalImpulse = d.normalImpulse;
        c.m_tangentImpulse = d.tangentImpulse;
      }
    };
    B.prototype.SolvePositionConstraints = function (a) {
      void 0 === a && (a = 0);
      for (var e = 0, b = 0; b < this.m_constraintCount; b++) {
        var f = this.m_constraints[b],
          c = f.bodyA,
          r = f.bodyB,
          d = c.m_mass * c.m_invMass,
          g = c.m_mass * c.m_invI,
          m = r.m_mass * r.m_invMass,
          F = r.m_mass * r.m_invI;
        B.s_psm.Initialize(f);
        for (var n = B.s_psm.m_normal, h = 0; h < f.pointCount; h++) {
          var p = f.points[h],
            x = B.s_psm.m_points[h],
            w = B.s_psm.m_separations[h],
            z = x.x - c.m_sweep.c.x,
            y = x.y - c.m_sweep.c.y,
            G = x.x - r.m_sweep.c.x;
          x = x.y - r.m_sweep.c.y;
          e = e < w ? e : w;
          w = V.Clamp(a * (w + Q.b2_linearSlop), -Q.b2_maxLinearCorrection, 0);
          w *= -p.equalizedMass;
          p = w * n.x;
          w *= n.y;
          c.m_sweep.c.x -= d * p;
          c.m_sweep.c.y -= d * w;
          c.m_sweep.a -= g * (z * w - y * p);
          c.SynchronizeTransform();
          r.m_sweep.c.x += m * p;
          r.m_sweep.c.y += m * w;
          r.m_sweep.a += F * (G * w - x * p);
          r.SynchronizeTransform();
        }
      }
      return e > -1.5 * Q.b2_linearSlop;
    };
    k.postDefs.push(function () {
      k.Dynamics.Contacts.b2ContactSolver.s_worldManifold = new F();
      k.Dynamics.Contacts.b2ContactSolver.s_psm = new G();
    });
    k.inherit(x, k.Dynamics.Contacts.b2Contact);
    x.prototype.__super = k.Dynamics.Contacts.b2Contact.prototype;
    x.b2EdgeAndCircleContact = function () {
      k.Dynamics.Contacts.b2Contact.b2Contact.apply(this, arguments);
    };
    x.Create = function () {
      return new x();
    };
    x.Destroy = function () {};
    x.prototype.Reset = function (a, e) {
      this.__super.Reset.call(this, a, e);
    };
    x.prototype.Evaluate = function () {
      var e = this.m_fixtureA.GetBody(),
        r = this.m_fixtureB.GetBody();
      this.b2CollideEdgeAndCircle(this.m_manifold, this.m_fixtureA.GetShape() instanceof b ? this.m_fixtureA.GetShape() : null, e.m_xf, this.m_fixtureB.GetShape() instanceof a ? this.m_fixtureB.GetShape() : null, r.m_xf);
    };
    x.prototype.b2CollideEdgeAndCircle = function () {};
    k.inherit(S, k.Dynamics.Contacts.b2Contact);
    S.prototype.__super = k.Dynamics.Contacts.b2Contact.prototype;
    S.b2NullContact = function () {
      k.Dynamics.Contacts.b2Contact.b2Contact.apply(this, arguments);
    };
    S.prototype.b2NullContact = function () {
      this.__super.b2Contact.call(this);
    };
    S.prototype.Evaluate = function () {};
    k.inherit(T, k.Dynamics.Contacts.b2Contact);
    T.prototype.__super = k.Dynamics.Contacts.b2Contact.prototype;
    T.b2PolyAndCircleContact = function () {
      k.Dynamics.Contacts.b2Contact.b2Contact.apply(this, arguments);
    };
    T.Create = function () {
      return new T();
    };
    T.Destroy = function () {};
    T.prototype.Reset = function (a, e) {
      this.__super.Reset.call(this, a, e);
      Q.b2Assert(a.GetType() == m.e_polygonShape);
      Q.b2Assert(e.GetType() == m.e_circleShape);
    };
    T.prototype.Evaluate = function () {
      var e = this.m_fixtureA.m_body,
        b = this.m_fixtureB.m_body;
      M.CollidePolygonAndCircle(this.m_manifold, this.m_fixtureA.GetShape() instanceof n ? this.m_fixtureA.GetShape() : null, e.m_xf, this.m_fixtureB.GetShape() instanceof a ? this.m_fixtureB.GetShape() : null, b.m_xf);
    };
    k.inherit(d, k.Dynamics.Contacts.b2Contact);
    d.prototype.__super = k.Dynamics.Contacts.b2Contact.prototype;
    d.b2PolyAndEdgeContact = function () {
      k.Dynamics.Contacts.b2Contact.b2Contact.apply(this, arguments);
    };
    d.Create = function () {
      return new d();
    };
    d.Destroy = function () {};
    d.prototype.Reset = function (a, e) {
      this.__super.Reset.call(this, a, e);
      Q.b2Assert(a.GetType() == m.e_polygonShape);
      Q.b2Assert(e.GetType() == m.e_edgeShape);
    };
    d.prototype.Evaluate = function () {
      var a = this.m_fixtureA.GetBody(),
        e = this.m_fixtureB.GetBody();
      this.b2CollidePolyAndEdge(this.m_manifold, this.m_fixtureA.GetShape() instanceof n ? this.m_fixtureA.GetShape() : null, a.m_xf, this.m_fixtureB.GetShape() instanceof b ? this.m_fixtureB.GetShape() : null, e.m_xf);
    };
    d.prototype.b2CollidePolyAndEdge = function () {};
    k.inherit(P, k.Dynamics.Contacts.b2Contact);
    P.prototype.__super = k.Dynamics.Contacts.b2Contact.prototype;
    P.b2PolygonContact = function () {
      k.Dynamics.Contacts.b2Contact.b2Contact.apply(this, arguments);
    };
    P.Create = function () {
      return new P();
    };
    P.Destroy = function () {};
    P.prototype.Reset = function (a, e) {
      this.__super.Reset.call(this, a, e);
    };
    P.prototype.Evaluate = function () {
      var a = this.m_fixtureA.GetBody(),
        e = this.m_fixtureB.GetBody();
      M.CollidePolygons(this.m_manifold, this.m_fixtureA.GetShape() instanceof n ? this.m_fixtureA.GetShape() : null, a.m_xf, this.m_fixtureB.GetShape() instanceof n ? this.m_fixtureB.GetShape() : null, e.m_xf);
    };
    G.b2PositionSolverManifold = function () {};
    G.prototype.b2PositionSolverManifold = function () {
      this.m_normal = new I();
      this.m_separations = new N(Q.b2_maxManifoldPoints);
      this.m_points = new D(Q.b2_maxManifoldPoints);
      for (var a = 0; a < Q.b2_maxManifoldPoints; a++) this.m_points[a] = new I();
    };
    G.prototype.Initialize = function (a) {
      Q.b2Assert(0 < a.pointCount);
      switch (a.type) {
        case R.e_circles:
          var e = a.bodyA.m_xf.R;
          var b = a.localPoint;
          var r = a.bodyA.m_xf.position.x + (e.col1.x * b.x + e.col2.x * b.y);
          var c = a.bodyA.m_xf.position.y + (e.col1.y * b.x + e.col2.y * b.y);
          e = a.bodyB.m_xf.R;
          b = a.points[0].localPoint;
          var f = a.bodyB.m_xf.position.x + (e.col1.x * b.x + e.col2.x * b.y);
          e = a.bodyB.m_xf.position.y + (e.col1.y * b.x + e.col2.y * b.y);
          b = f - r;
          var d = e - c;
          var g = b * b + d * d;
          g > Number.MIN_VALUE * Number.MIN_VALUE ? (g = Math.sqrt(g), this.m_normal.x = b / g, this.m_normal.y = d / g) : (this.m_normal.x = 1, this.m_normal.y = 0);
          this.m_points[0].x = .5 * (r + f);
          this.m_points[0].y = .5 * (c + e);
          this.m_separations[0] = b * this.m_normal.x + d * this.m_normal.y - a.radius;
          break;
        case R.e_faceA:
          e = a.bodyA.m_xf.R;
          b = a.localPlaneNormal;
          this.m_normal.x = e.col1.x * b.x + e.col2.x * b.y;
          this.m_normal.y = e.col1.y * b.x + e.col2.y * b.y;
          e = a.bodyA.m_xf.R;
          b = a.localPoint;
          f = a.bodyA.m_xf.position.x + (e.col1.x * b.x + e.col2.x * b.y);
          d = a.bodyA.m_xf.position.y + (e.col1.y * b.x + e.col2.y * b.y);
          e = a.bodyB.m_xf.R;
          for (r = 0; r < a.pointCount; ++r) b = a.points[r].localPoint, c = a.bodyB.m_xf.position.x + (e.col1.x * b.x + e.col2.x * b.y), b = a.bodyB.m_xf.position.y + (e.col1.y * b.x + e.col2.y * b.y), this.m_separations[r] = (c - f) * this.m_normal.x + (b - d) * this.m_normal.y - a.radius, this.m_points[r].x = c, this.m_points[r].y = b;
          break;
        case R.e_faceB:
          e = a.bodyB.m_xf.R;
          b = a.localPlaneNormal;
          this.m_normal.x = e.col1.x * b.x + e.col2.x * b.y;
          this.m_normal.y = e.col1.y * b.x + e.col2.y * b.y;
          e = a.bodyB.m_xf.R;
          b = a.localPoint;
          f = a.bodyB.m_xf.position.x + (e.col1.x * b.x + e.col2.x * b.y);
          d = a.bodyB.m_xf.position.y + (e.col1.y * b.x + e.col2.y * b.y);
          e = a.bodyA.m_xf.R;
          for (r = 0; r < a.pointCount; ++r) b = a.points[r].localPoint, c = a.bodyA.m_xf.position.x + (e.col1.x * b.x + e.col2.x * b.y), b = a.bodyA.m_xf.position.y + (e.col1.y * b.x + e.col2.y * b.y), this.m_separations[r] = (c - f) * this.m_normal.x + (b - d) * this.m_normal.y - a.radius, this.m_points[r].Set(c, b);
          this.m_normal.x *= -1;
          this.m_normal.y *= -1;
      }
    };
    k.postDefs.push(function () {
      k.Dynamics.Contacts.b2PositionSolverManifold.circlePointA = new I();
      k.Dynamics.Contacts.b2PositionSolverManifold.circlePointB = new I();
    });
  })();
  (function () {
    var a = k.Common.Math.b2Mat22,
      b = k.Common.Math.b2Math,
      n = k.Common.Math.b2Vec2,
      m = k.Common.b2Color,
      p = k.Dynamics.Controllers.b2BuoyancyController,
      g = k.Dynamics.Controllers.b2ConstantAccelController,
      y = k.Dynamics.Controllers.b2ConstantForceController,
      h = k.Dynamics.Controllers.b2Controller,
      w = k.Dynamics.Controllers.b2ControllerEdge,
      O = k.Dynamics.Controllers.b2GravityController,
      L = k.Dynamics.Controllers.b2TensorDampingController;
    k.inherit(p, k.Dynamics.Controllers.b2Controller);
    p.prototype.__super = k.Dynamics.Controllers.b2Controller.prototype;
    p.b2BuoyancyController = function () {
      k.Dynamics.Controllers.b2Controller.b2Controller.apply(this, arguments);
      this.normal = new n(0, -1);
      this.density = this.offset = 0;
      this.velocity = new n(0, 0);
      this.linearDrag = 2;
      this.angularDrag = 1;
      this.useDensity = !1;
      this.useWorldGravity = !0;
      this.gravity = null;
    };
    p.prototype.Step = function () {
      if (this.m_bodyList) {
        this.useWorldGravity && (this.gravity = this.GetWorld().GetGravity().Copy());
        for (var a = this.m_bodyList; a; a = a.nextBody) {
          var b = a.body;
          if (0 != b.IsAwake()) {
            for (var g = new n(), m = new n(), h = 0, d = 0, p = b.GetFixtureList(); p; p = p.GetNext()) {
              var w = new n(),
                y = p.GetShape().ComputeSubmergedArea(this.normal, this.offset, b.GetTransform(), w);
              h += y;
              g.x += y * w.x;
              g.y += y * w.y;
              d += 1 * y;
              m.x += y * w.x;
              m.y += y * w.y;
            }
            g.x /= h;
            g.y /= h;
            m.x /= d;
            m.y /= d;
            h < Number.MIN_VALUE || (d = this.gravity.GetNegative(), d.Multiply(this.density * h), b.ApplyForce(d, m), m = b.GetLinearVelocityFromWorldPoint(g), m.Subtract(this.velocity), m.Multiply(-this.linearDrag * h), b.ApplyForce(m, g), b.ApplyTorque(-b.GetInertia() / b.GetMass() * h * b.GetAngularVelocity() * this.angularDrag));
          }
        }
      }
    };
    p.prototype.Draw = function (a) {
      var b = new n(),
        g = new n();
      b.x = this.normal.x * this.offset + 1E3 * this.normal.y;
      b.y = this.normal.y * this.offset - 1E3 * this.normal.x;
      g.x = this.normal.x * this.offset - 1E3 * this.normal.y;
      g.y = this.normal.y * this.offset + 1E3 * this.normal.x;
      var h = new m(0, 0, 1);
      a.DrawSegment(b, g, h);
    };
    k.inherit(g, k.Dynamics.Controllers.b2Controller);
    g.prototype.__super = k.Dynamics.Controllers.b2Controller.prototype;
    g.b2ConstantAccelController = function () {
      k.Dynamics.Controllers.b2Controller.b2Controller.apply(this, arguments);
      this.A = new n(0, 0);
    };
    g.prototype.Step = function (a) {
      a = new n(this.A.x * a.dt, this.A.y * a.dt);
      for (var b = this.m_bodyList; b; b = b.nextBody) {
        var g = b.body;
        g.IsAwake() && g.SetLinearVelocity(new n(g.GetLinearVelocity().x + a.x, g.GetLinearVelocity().y + a.y));
      }
    };
    k.inherit(y, k.Dynamics.Controllers.b2Controller);
    y.prototype.__super = k.Dynamics.Controllers.b2Controller.prototype;
    y.b2ConstantForceController = function () {
      k.Dynamics.Controllers.b2Controller.b2Controller.apply(this, arguments);
      this.F = new n(0, 0);
    };
    y.prototype.Step = function () {
      for (var a = this.m_bodyList; a; a = a.nextBody) {
        var b = a.body;
        b.IsAwake() && b.ApplyForce(this.F, b.GetWorldCenter());
      }
    };
    h.b2Controller = function () {};
    h.prototype.Step = function () {};
    h.prototype.Draw = function () {};
    h.prototype.AddBody = function (a) {
      var b = new w();
      b.controller = this;
      b.body = a;
      b.nextBody = this.m_bodyList;
      b.prevBody = null;
      this.m_bodyList = b;
      b.nextBody && (b.nextBody.prevBody = b);
      this.m_bodyCount++;
      b.nextController = a.m_controllerList;
      b.prevController = null;
      a.m_controllerList = b;
      b.nextController && (b.nextController.prevController = b);
      a.m_controllerCount++;
    };
    h.prototype.RemoveBody = function (a) {
      for (var b = a.m_controllerList; b && b.controller != this;) b = b.nextController;
      b.prevBody && (b.prevBody.nextBody = b.nextBody);
      b.nextBody && (b.nextBody.prevBody = b.prevBody);
      b.nextController && (b.nextController.prevController = b.prevController);
      b.prevController && (b.prevController.nextController = b.nextController);
      this.m_bodyList == b && (this.m_bodyList = b.nextBody);
      a.m_controllerList == b && (a.m_controllerList = b.nextController);
      a.m_controllerCount--;
      this.m_bodyCount--;
    };
    h.prototype.Clear = function () {
      for (; this.m_bodyList;) this.RemoveBody(this.m_bodyList.body);
    };
    h.prototype.GetNext = function () {
      return this.m_next;
    };
    h.prototype.GetWorld = function () {
      return this.m_world;
    };
    h.prototype.GetBodyList = function () {
      return this.m_bodyList;
    };
    w.b2ControllerEdge = function () {};
    k.inherit(O, k.Dynamics.Controllers.b2Controller);
    O.prototype.__super = k.Dynamics.Controllers.b2Controller.prototype;
    O.b2GravityController = function () {
      k.Dynamics.Controllers.b2Controller.b2Controller.apply(this, arguments);
      this.G = 1;
      this.invSqr = !0;
    };
    O.prototype.Step = function () {
      var a, b;
      if (this.invSqr) for (a = this.m_bodyList; a; a = a.nextBody) {
        var g = a.body;
        var m = g.GetWorldCenter();
        var h = g.GetMass();
        for (b = this.m_bodyList; b != a; b = b.nextBody) {
          var d = b.body;
          var p = d.GetWorldCenter();
          var w = p.x - m.x;
          var y = p.y - m.y;
          var H = w * w + y * y;
          H < Number.MIN_VALUE || (w = new n(w, y), w.Multiply(this.G / H / Math.sqrt(H) * h * d.GetMass()), g.IsAwake() && g.ApplyForce(w, m), w.Multiply(-1), d.IsAwake() && d.ApplyForce(w, p));
        }
      } else for (a = this.m_bodyList; a; a = a.nextBody) for (g = a.body, m = g.GetWorldCenter(), h = g.GetMass(), b = this.m_bodyList; b != a; b = b.nextBody) d = b.body, p = d.GetWorldCenter(), w = p.x - m.x, y = p.y - m.y, H = w * w + y * y, H < Number.MIN_VALUE || (w = new n(w, y), w.Multiply(this.G / H * h * d.GetMass()), g.IsAwake() && g.ApplyForce(w, m), w.Multiply(-1), d.IsAwake() && d.ApplyForce(w, p));
    };
    k.inherit(L, k.Dynamics.Controllers.b2Controller);
    L.prototype.__super = k.Dynamics.Controllers.b2Controller.prototype;
    L.b2TensorDampingController = function () {
      k.Dynamics.Controllers.b2Controller.b2Controller.apply(this, arguments);
      this.T = new a();
      this.maxTimestep = 0;
    };
    L.prototype.SetAxisAligned = function (a, b) {
      void 0 === a && (a = 0);
      void 0 === b && (b = 0);
      this.T.col1.x = -a;
      this.T.col1.y = 0;
      this.T.col2.x = 0;
      this.T.col2.y = -b;
      this.maxTimestep = 0 < a || 0 < b ? 1 / Math.max(a, b) : 0;
    };
    L.prototype.Step = function (a) {
      a = a.dt;
      if (!(a <= Number.MIN_VALUE)) {
        a > this.maxTimestep && 0 < this.maxTimestep && (a = this.maxTimestep);
        for (var g = this.m_bodyList; g; g = g.nextBody) {
          var m = g.body;
          if (m.IsAwake()) {
            var h = m.GetWorldVector(b.MulMV(this.T, m.GetLocalVector(m.GetLinearVelocity())));
            m.SetLinearVelocity(new n(m.GetLinearVelocity().x + h.x * a, m.GetLinearVelocity().y + h.y * a));
          }
        }
      }
    };
  })();
  (function () {
    var a = k.Common.b2Settings,
      b = k.Common.Math.b2Mat22,
      n = k.Common.Math.b2Mat33,
      m = k.Common.Math.b2Math,
      p = k.Common.Math.b2Vec2,
      g = k.Common.Math.b2Vec3,
      y = k.Dynamics.Joints.b2DistanceJoint,
      h = k.Dynamics.Joints.b2DistanceJointDef,
      w = k.Dynamics.Joints.b2FrictionJoint,
      O = k.Dynamics.Joints.b2FrictionJointDef,
      L = k.Dynamics.Joints.b2GearJoint,
      z = k.Dynamics.Joints.b2GearJointDef,
      B = k.Dynamics.Joints.b2Jacobian,
      x = k.Dynamics.Joints.b2Joint,
      S = k.Dynamics.Joints.b2JointDef,
      T = k.Dynamics.Joints.b2JointEdge,
      d = k.Dynamics.Joints.b2LineJoint,
      P = k.Dynamics.Joints.b2LineJointDef,
      G = k.Dynamics.Joints.b2MouseJoint,
      J = k.Dynamics.Joints.b2MouseJointDef,
      H = k.Dynamics.Joints.b2PrismaticJoint,
      Q = k.Dynamics.Joints.b2PrismaticJointDef,
      C = k.Dynamics.Joints.b2PulleyJoint,
      V = k.Dynamics.Joints.b2PulleyJointDef,
      I = k.Dynamics.Joints.b2RevoluteJoint,
      M = k.Dynamics.Joints.b2RevoluteJointDef,
      W = k.Dynamics.Joints.b2WeldJoint,
      R = k.Dynamics.Joints.b2WeldJointDef;
    k.inherit(y, k.Dynamics.Joints.b2Joint);
    y.prototype.__super = k.Dynamics.Joints.b2Joint.prototype;
    y.b2DistanceJoint = function () {
      k.Dynamics.Joints.b2Joint.b2Joint.apply(this, arguments);
      this.m_localAnchor1 = new p();
      this.m_localAnchor2 = new p();
      this.m_u = new p();
    };
    y.prototype.GetAnchorA = function () {
      return this.m_bodyA.GetWorldPoint(this.m_localAnchor1);
    };
    y.prototype.GetAnchorB = function () {
      return this.m_bodyB.GetWorldPoint(this.m_localAnchor2);
    };
    y.prototype.GetReactionForce = function (a) {
      void 0 === a && (a = 0);
      return new p(a * this.m_impulse * this.m_u.x, a * this.m_impulse * this.m_u.y);
    };
    y.prototype.GetReactionTorque = function () {
      return 0;
    };
    y.prototype.GetLength = function () {
      return this.m_length;
    };
    y.prototype.SetLength = function (a) {
      void 0 === a && (a = 0);
      this.m_length = a;
    };
    y.prototype.GetFrequency = function () {
      return this.m_frequencyHz;
    };
    y.prototype.SetFrequency = function (a) {
      void 0 === a && (a = 0);
      this.m_frequencyHz = a;
    };
    y.prototype.GetDampingRatio = function () {
      return this.m_dampingRatio;
    };
    y.prototype.SetDampingRatio = function (a) {
      void 0 === a && (a = 0);
      this.m_dampingRatio = a;
    };
    y.prototype.b2DistanceJoint = function (a) {
      this.__super.b2Joint.call(this, a);
      this.m_localAnchor1.SetV(a.localAnchorA);
      this.m_localAnchor2.SetV(a.localAnchorB);
      this.m_length = a.length;
      this.m_frequencyHz = a.frequencyHz;
      this.m_dampingRatio = a.dampingRatio;
      this.m_bias = this.m_gamma = this.m_impulse = 0;
    };
    y.prototype.InitVelocityConstraints = function (e) {
      var b = this.m_bodyA,
        d = this.m_bodyB;
      var f = b.m_xf.R;
      var g = this.m_localAnchor1.x - b.m_sweep.localCenter.x,
        m = this.m_localAnchor1.y - b.m_sweep.localCenter.y;
      var h = f.col1.x * g + f.col2.x * m;
      m = f.col1.y * g + f.col2.y * m;
      g = h;
      f = d.m_xf.R;
      var c = this.m_localAnchor2.x - d.m_sweep.localCenter.x,
        l = this.m_localAnchor2.y - d.m_sweep.localCenter.y;
      h = f.col1.x * c + f.col2.x * l;
      l = f.col1.y * c + f.col2.y * l;
      c = h;
      this.m_u.x = d.m_sweep.c.x + c - b.m_sweep.c.x - g;
      this.m_u.y = d.m_sweep.c.y + l - b.m_sweep.c.y - m;
      h = Math.sqrt(this.m_u.x * this.m_u.x + this.m_u.y * this.m_u.y);
      h > a.b2_linearSlop ? this.m_u.Multiply(1 / h) : this.m_u.SetZero();
      f = g * this.m_u.y - m * this.m_u.x;
      var u = c * this.m_u.y - l * this.m_u.x;
      f = b.m_invMass + b.m_invI * f * f + d.m_invMass + d.m_invI * u * u;
      this.m_mass = 0 != f ? 1 / f : 0;
      if (0 < this.m_frequencyHz) {
        h -= this.m_length;
        u = 2 * Math.PI * this.m_frequencyHz;
        var q = this.m_mass * u * u;
        this.m_gamma = e.dt * (2 * this.m_mass * this.m_dampingRatio * u + e.dt * q);
        this.m_gamma = 0 != this.m_gamma ? 1 / this.m_gamma : 0;
        this.m_bias = h * e.dt * q * this.m_gamma;
        this.m_mass = f + this.m_gamma;
        this.m_mass = 0 != this.m_mass ? 1 / this.m_mass : 0;
      }
      e.warmStarting ? (this.m_impulse *= e.dtRatio, e = this.m_impulse * this.m_u.x, f = this.m_impulse * this.m_u.y, b.m_linearVelocity.x -= b.m_invMass * e, b.m_linearVelocity.y -= b.m_invMass * f, b.m_angularVelocity -= b.m_invI * (g * f - m * e), d.m_linearVelocity.x += d.m_invMass * e, d.m_linearVelocity.y += d.m_invMass * f, d.m_angularVelocity += d.m_invI * (c * f - l * e)) : this.m_impulse = 0;
    };
    y.prototype.SolveVelocityConstraints = function () {
      var a = this.m_bodyA,
        b = this.m_bodyB;
      var d = a.m_xf.R;
      var f = this.m_localAnchor1.x - a.m_sweep.localCenter.x,
        g = this.m_localAnchor1.y - a.m_sweep.localCenter.y,
        m = d.col1.x * f + d.col2.x * g;
      g = d.col1.y * f + d.col2.y * g;
      f = m;
      d = b.m_xf.R;
      var h = this.m_localAnchor2.x - b.m_sweep.localCenter.x,
        c = this.m_localAnchor2.y - b.m_sweep.localCenter.y;
      m = d.col1.x * h + d.col2.x * c;
      c = d.col1.y * h + d.col2.y * c;
      h = m;
      m = -this.m_mass * (this.m_u.x * (b.m_linearVelocity.x + -b.m_angularVelocity * c - (a.m_linearVelocity.x + -a.m_angularVelocity * g)) + this.m_u.y * (b.m_linearVelocity.y + b.m_angularVelocity * h - (a.m_linearVelocity.y + a.m_angularVelocity * f)) + this.m_bias + this.m_gamma * this.m_impulse);
      this.m_impulse += m;
      d = m * this.m_u.x;
      m *= this.m_u.y;
      a.m_linearVelocity.x -= a.m_invMass * d;
      a.m_linearVelocity.y -= a.m_invMass * m;
      a.m_angularVelocity -= a.m_invI * (f * m - g * d);
      b.m_linearVelocity.x += b.m_invMass * d;
      b.m_linearVelocity.y += b.m_invMass * m;
      b.m_angularVelocity += b.m_invI * (h * m - c * d);
    };
    y.prototype.SolvePositionConstraints = function () {
      if (0 < this.m_frequencyHz) return !0;
      var e = this.m_bodyA,
        b = this.m_bodyB;
      var d = e.m_xf.R;
      var f = this.m_localAnchor1.x - e.m_sweep.localCenter.x,
        g = this.m_localAnchor1.y - e.m_sweep.localCenter.y,
        h = d.col1.x * f + d.col2.x * g;
      g = d.col1.y * f + d.col2.y * g;
      f = h;
      d = b.m_xf.R;
      var n = this.m_localAnchor2.x - b.m_sweep.localCenter.x,
        c = this.m_localAnchor2.y - b.m_sweep.localCenter.y;
      h = d.col1.x * n + d.col2.x * c;
      c = d.col1.y * n + d.col2.y * c;
      n = h;
      h = b.m_sweep.c.x + n - e.m_sweep.c.x - f;
      var l = b.m_sweep.c.y + c - e.m_sweep.c.y - g;
      d = Math.sqrt(h * h + l * l);
      h /= d;
      l /= d;
      d -= this.m_length;
      d = m.Clamp(d, -a.b2_maxLinearCorrection, a.b2_maxLinearCorrection);
      var u = -this.m_mass * d;
      this.m_u.Set(h, l);
      h = u * this.m_u.x;
      l = u * this.m_u.y;
      e.m_sweep.c.x -= e.m_invMass * h;
      e.m_sweep.c.y -= e.m_invMass * l;
      e.m_sweep.a -= e.m_invI * (f * l - g * h);
      b.m_sweep.c.x += b.m_invMass * h;
      b.m_sweep.c.y += b.m_invMass * l;
      b.m_sweep.a += b.m_invI * (n * l - c * h);
      e.SynchronizeTransform();
      b.SynchronizeTransform();
      return m.Abs(d) < a.b2_linearSlop;
    };
    k.inherit(h, k.Dynamics.Joints.b2JointDef);
    h.prototype.__super = k.Dynamics.Joints.b2JointDef.prototype;
    h.b2DistanceJointDef = function () {
      k.Dynamics.Joints.b2JointDef.b2JointDef.apply(this, arguments);
      this.localAnchorA = new p();
      this.localAnchorB = new p();
    };
    h.prototype.b2DistanceJointDef = function () {
      this.__super.b2JointDef.call(this);
      this.type = x.e_distanceJoint;
      this.length = 1;
      this.dampingRatio = this.frequencyHz = 0;
    };
    h.prototype.Initialize = function (a, b, d, f) {
      this.bodyA = a;
      this.bodyB = b;
      this.localAnchorA.SetV(this.bodyA.GetLocalPoint(d));
      this.localAnchorB.SetV(this.bodyB.GetLocalPoint(f));
      a = f.x - d.x;
      d = f.y - d.y;
      this.length = Math.sqrt(a * a + d * d);
      this.dampingRatio = this.frequencyHz = 0;
    };
    k.inherit(w, k.Dynamics.Joints.b2Joint);
    w.prototype.__super = k.Dynamics.Joints.b2Joint.prototype;
    w.b2FrictionJoint = function () {
      k.Dynamics.Joints.b2Joint.b2Joint.apply(this, arguments);
      this.m_localAnchorA = new p();
      this.m_localAnchorB = new p();
      this.m_linearMass = new b();
      this.m_linearImpulse = new p();
    };
    w.prototype.GetAnchorA = function () {
      return this.m_bodyA.GetWorldPoint(this.m_localAnchorA);
    };
    w.prototype.GetAnchorB = function () {
      return this.m_bodyB.GetWorldPoint(this.m_localAnchorB);
    };
    w.prototype.GetReactionForce = function (a) {
      void 0 === a && (a = 0);
      return new p(a * this.m_linearImpulse.x, a * this.m_linearImpulse.y);
    };
    w.prototype.GetReactionTorque = function (a) {
      void 0 === a && (a = 0);
      return a * this.m_angularImpulse;
    };
    w.prototype.SetMaxForce = function (a) {
      void 0 === a && (a = 0);
      this.m_maxForce = a;
    };
    w.prototype.GetMaxForce = function () {
      return this.m_maxForce;
    };
    w.prototype.SetMaxTorque = function (a) {
      void 0 === a && (a = 0);
      this.m_maxTorque = a;
    };
    w.prototype.GetMaxTorque = function () {
      return this.m_maxTorque;
    };
    w.prototype.b2FrictionJoint = function (a) {
      this.__super.b2Joint.call(this, a);
      this.m_localAnchorA.SetV(a.localAnchorA);
      this.m_localAnchorB.SetV(a.localAnchorB);
      this.m_linearMass.SetZero();
      this.m_angularMass = 0;
      this.m_linearImpulse.SetZero();
      this.m_angularImpulse = 0;
      this.m_maxForce = a.maxForce;
      this.m_maxTorque = a.maxTorque;
    };
    w.prototype.InitVelocityConstraints = function (a) {
      var e = this.m_bodyA,
        d = this.m_bodyB;
      var f = e.m_xf.R;
      var g = this.m_localAnchorA.x - e.m_sweep.localCenter.x,
        m = this.m_localAnchorA.y - e.m_sweep.localCenter.y;
      var h = f.col1.x * g + f.col2.x * m;
      m = f.col1.y * g + f.col2.y * m;
      g = h;
      f = d.m_xf.R;
      var c = this.m_localAnchorB.x - d.m_sweep.localCenter.x,
        l = this.m_localAnchorB.y - d.m_sweep.localCenter.y;
      h = f.col1.x * c + f.col2.x * l;
      l = f.col1.y * c + f.col2.y * l;
      c = h;
      f = e.m_invMass;
      h = d.m_invMass;
      var u = e.m_invI,
        q = d.m_invI,
        n = new b();
      n.col1.x = f + h;
      n.col2.x = 0;
      n.col1.y = 0;
      n.col2.y = f + h;
      n.col1.x += u * m * m;
      n.col2.x += -u * g * m;
      n.col1.y += -u * g * m;
      n.col2.y += u * g * g;
      n.col1.x += q * l * l;
      n.col2.x += -q * c * l;
      n.col1.y += -q * c * l;
      n.col2.y += q * c * c;
      n.GetInverse(this.m_linearMass);
      this.m_angularMass = u + q;
      0 < this.m_angularMass && (this.m_angularMass = 1 / this.m_angularMass);
      a.warmStarting ? (this.m_linearImpulse.x *= a.dtRatio, this.m_linearImpulse.y *= a.dtRatio, this.m_angularImpulse *= a.dtRatio, a = this.m_linearImpulse, e.m_linearVelocity.x -= f * a.x, e.m_linearVelocity.y -= f * a.y, e.m_angularVelocity -= u * (g * a.y - m * a.x + this.m_angularImpulse), d.m_linearVelocity.x += h * a.x, d.m_linearVelocity.y += h * a.y, d.m_angularVelocity += q * (c * a.y - l * a.x + this.m_angularImpulse)) : (this.m_linearImpulse.SetZero(), this.m_angularImpulse = 0);
    };
    w.prototype.SolveVelocityConstraints = function (a) {
      var e = this.m_bodyA,
        b = this.m_bodyB,
        f = e.m_linearVelocity,
        d = e.m_angularVelocity,
        g = b.m_linearVelocity,
        h = b.m_angularVelocity,
        c = e.m_invMass,
        l = b.m_invMass,
        n = e.m_invI,
        q = b.m_invI;
      var t = e.m_xf.R;
      var w = this.m_localAnchorA.x - e.m_sweep.localCenter.x,
        x = this.m_localAnchorA.y - e.m_sweep.localCenter.y;
      var y = t.col1.x * w + t.col2.x * x;
      x = t.col1.y * w + t.col2.y * x;
      w = y;
      t = b.m_xf.R;
      var z = this.m_localAnchorB.x - b.m_sweep.localCenter.x,
        B = this.m_localAnchorB.y - b.m_sweep.localCenter.y;
      y = t.col1.x * z + t.col2.x * B;
      B = t.col1.y * z + t.col2.y * B;
      z = y;
      y = -this.m_angularMass * (h - d);
      var C = this.m_angularImpulse;
      t = a.dt * this.m_maxTorque;
      this.m_angularImpulse = m.Clamp(this.m_angularImpulse + y, -t, t);
      y = this.m_angularImpulse - C;
      d -= n * y;
      h += q * y;
      t = m.MulMV(this.m_linearMass, new p(-(g.x - h * B - f.x + d * x), -(g.y + h * z - f.y - d * w)));
      y = this.m_linearImpulse.Copy();
      this.m_linearImpulse.Add(t);
      t = a.dt * this.m_maxForce;
      this.m_linearImpulse.LengthSquared() > t * t && (this.m_linearImpulse.Normalize(), this.m_linearImpulse.Multiply(t));
      t = m.SubtractVV(this.m_linearImpulse, y);
      f.x -= c * t.x;
      f.y -= c * t.y;
      d -= n * (w * t.y - x * t.x);
      g.x += l * t.x;
      g.y += l * t.y;
      h += q * (z * t.y - B * t.x);
      e.m_angularVelocity = d;
      b.m_angularVelocity = h;
    };
    w.prototype.SolvePositionConstraints = function () {
      return !0;
    };
    k.inherit(O, k.Dynamics.Joints.b2JointDef);
    O.prototype.__super = k.Dynamics.Joints.b2JointDef.prototype;
    O.b2FrictionJointDef = function () {
      k.Dynamics.Joints.b2JointDef.b2JointDef.apply(this, arguments);
      this.localAnchorA = new p();
      this.localAnchorB = new p();
    };
    O.prototype.b2FrictionJointDef = function () {
      this.__super.b2JointDef.call(this);
      this.type = x.e_frictionJoint;
      this.maxTorque = this.maxForce = 0;
    };
    O.prototype.Initialize = function (a, b, d) {
      this.bodyA = a;
      this.bodyB = b;
      this.localAnchorA.SetV(this.bodyA.GetLocalPoint(d));
      this.localAnchorB.SetV(this.bodyB.GetLocalPoint(d));
    };
    k.inherit(L, k.Dynamics.Joints.b2Joint);
    L.prototype.__super = k.Dynamics.Joints.b2Joint.prototype;
    L.b2GearJoint = function () {
      k.Dynamics.Joints.b2Joint.b2Joint.apply(this, arguments);
      this.m_groundAnchor1 = new p();
      this.m_groundAnchor2 = new p();
      this.m_localAnchor1 = new p();
      this.m_localAnchor2 = new p();
      this.m_J = new B();
    };
    L.prototype.GetAnchorA = function () {
      return this.m_bodyA.GetWorldPoint(this.m_localAnchor1);
    };
    L.prototype.GetAnchorB = function () {
      return this.m_bodyB.GetWorldPoint(this.m_localAnchor2);
    };
    L.prototype.GetReactionForce = function (a) {
      void 0 === a && (a = 0);
      return new p(a * this.m_impulse * this.m_J.linearB.x, a * this.m_impulse * this.m_J.linearB.y);
    };
    L.prototype.GetReactionTorque = function (a) {
      void 0 === a && (a = 0);
      var e = this.m_bodyB.m_xf.R,
        b = this.m_localAnchor1.x - this.m_bodyB.m_sweep.localCenter.x,
        f = this.m_localAnchor1.y - this.m_bodyB.m_sweep.localCenter.y,
        d = e.col1.x * b + e.col2.x * f;
      f = e.col1.y * b + e.col2.y * f;
      return a * (this.m_impulse * this.m_J.angularB - d * this.m_impulse * this.m_J.linearB.y + f * this.m_impulse * this.m_J.linearB.x);
    };
    L.prototype.GetRatio = function () {
      return this.m_ratio;
    };
    L.prototype.SetRatio = function (a) {
      void 0 === a && (a = 0);
      this.m_ratio = a;
    };
    L.prototype.b2GearJoint = function (a) {
      this.__super.b2Joint.call(this, a);
      var e = parseInt(a.joint1.m_type),
        b = parseInt(a.joint2.m_type);
      this.m_prismatic2 = this.m_revolute2 = this.m_prismatic1 = this.m_revolute1 = null;
      this.m_ground1 = a.joint1.GetBodyA();
      this.m_bodyA = a.joint1.GetBodyB();
      e == x.e_revoluteJoint ? (this.m_revolute1 = a.joint1 instanceof I ? a.joint1 : null, this.m_groundAnchor1.SetV(this.m_revolute1.m_localAnchor1), this.m_localAnchor1.SetV(this.m_revolute1.m_localAnchor2), e = this.m_revolute1.GetJointAngle()) : (this.m_prismatic1 = a.joint1 instanceof H ? a.joint1 : null, this.m_groundAnchor1.SetV(this.m_prismatic1.m_localAnchor1), this.m_localAnchor1.SetV(this.m_prismatic1.m_localAnchor2), e = this.m_prismatic1.GetJointTranslation());
      this.m_ground2 = a.joint2.GetBodyA();
      this.m_bodyB = a.joint2.GetBodyB();
      b == x.e_revoluteJoint ? (this.m_revolute2 = a.joint2 instanceof I ? a.joint2 : null, this.m_groundAnchor2.SetV(this.m_revolute2.m_localAnchor1), this.m_localAnchor2.SetV(this.m_revolute2.m_localAnchor2), b = this.m_revolute2.GetJointAngle()) : (this.m_prismatic2 = a.joint2 instanceof H ? a.joint2 : null, this.m_groundAnchor2.SetV(this.m_prismatic2.m_localAnchor1), this.m_localAnchor2.SetV(this.m_prismatic2.m_localAnchor2), b = this.m_prismatic2.GetJointTranslation());
      this.m_ratio = a.ratio;
      this.m_constant = e + this.m_ratio * b;
      this.m_impulse = 0;
    };
    L.prototype.InitVelocityConstraints = function (a) {
      var e = this.m_ground1,
        b = this.m_ground2,
        f = this.m_bodyA,
        d = this.m_bodyB,
        g = 0;
      this.m_J.SetZero();
      if (this.m_revolute1) this.m_J.angularA = -1, g += f.m_invI;else {
        var m = e.m_xf.R;
        var c = this.m_prismatic1.m_localXAxis1;
        e = m.col1.x * c.x + m.col2.x * c.y;
        c = m.col1.y * c.x + m.col2.y * c.y;
        m = f.m_xf.R;
        var l = this.m_localAnchor1.x - f.m_sweep.localCenter.x;
        var h = this.m_localAnchor1.y - f.m_sweep.localCenter.y;
        var q = m.col1.x * l + m.col2.x * h;
        h = m.col1.y * l + m.col2.y * h;
        m = q * c - h * e;
        this.m_J.linearA.Set(-e, -c);
        this.m_J.angularA = -m;
        g += f.m_invMass + f.m_invI * m * m;
      }
      this.m_revolute2 ? (this.m_J.angularB = -this.m_ratio, g += this.m_ratio * this.m_ratio * d.m_invI) : (m = b.m_xf.R, c = this.m_prismatic2.m_localXAxis1, e = m.col1.x * c.x + m.col2.x * c.y, c = m.col1.y * c.x + m.col2.y * c.y, m = d.m_xf.R, l = this.m_localAnchor2.x - d.m_sweep.localCenter.x, h = this.m_localAnchor2.y - d.m_sweep.localCenter.y, q = m.col1.x * l + m.col2.x * h, h = m.col1.y * l + m.col2.y * h, m = q * c - h * e, this.m_J.linearB.Set(-this.m_ratio * e, -this.m_ratio * c), this.m_J.angularB = -this.m_ratio * m, g += this.m_ratio * this.m_ratio * (d.m_invMass + d.m_invI * m * m));
      this.m_mass = 0 < g ? 1 / g : 0;
      a.warmStarting ? (f.m_linearVelocity.x += f.m_invMass * this.m_impulse * this.m_J.linearA.x, f.m_linearVelocity.y += f.m_invMass * this.m_impulse * this.m_J.linearA.y, f.m_angularVelocity += f.m_invI * this.m_impulse * this.m_J.angularA, d.m_linearVelocity.x += d.m_invMass * this.m_impulse * this.m_J.linearB.x, d.m_linearVelocity.y += d.m_invMass * this.m_impulse * this.m_J.linearB.y, d.m_angularVelocity += d.m_invI * this.m_impulse * this.m_J.angularB) : this.m_impulse = 0;
    };
    L.prototype.SolveVelocityConstraints = function () {
      var a = this.m_bodyA,
        b = this.m_bodyB,
        d = this.m_J.Compute(a.m_linearVelocity, a.m_angularVelocity, b.m_linearVelocity, b.m_angularVelocity);
      d *= -this.m_mass;
      this.m_impulse += d;
      a.m_linearVelocity.x += a.m_invMass * d * this.m_J.linearA.x;
      a.m_linearVelocity.y += a.m_invMass * d * this.m_J.linearA.y;
      a.m_angularVelocity += a.m_invI * d * this.m_J.angularA;
      b.m_linearVelocity.x += b.m_invMass * d * this.m_J.linearB.x;
      b.m_linearVelocity.y += b.m_invMass * d * this.m_J.linearB.y;
      b.m_angularVelocity += b.m_invI * d * this.m_J.angularB;
    };
    L.prototype.SolvePositionConstraints = function () {
      var e = this.m_bodyA,
        b = this.m_bodyB;
      var d = this.m_revolute1 ? this.m_revolute1.GetJointAngle() : this.m_prismatic1.GetJointTranslation();
      var f = this.m_revolute2 ? this.m_revolute2.GetJointAngle() : this.m_prismatic2.GetJointTranslation();
      d = -this.m_mass * (this.m_constant - (d + this.m_ratio * f));
      e.m_sweep.c.x += e.m_invMass * d * this.m_J.linearA.x;
      e.m_sweep.c.y += e.m_invMass * d * this.m_J.linearA.y;
      e.m_sweep.a += e.m_invI * d * this.m_J.angularA;
      b.m_sweep.c.x += b.m_invMass * d * this.m_J.linearB.x;
      b.m_sweep.c.y += b.m_invMass * d * this.m_J.linearB.y;
      b.m_sweep.a += b.m_invI * d * this.m_J.angularB;
      e.SynchronizeTransform();
      b.SynchronizeTransform();
      return 0 < a.b2_linearSlop;
    };
    k.inherit(z, k.Dynamics.Joints.b2JointDef);
    z.prototype.__super = k.Dynamics.Joints.b2JointDef.prototype;
    z.b2GearJointDef = function () {
      k.Dynamics.Joints.b2JointDef.b2JointDef.apply(this, arguments);
    };
    z.prototype.b2GearJointDef = function () {
      this.__super.b2JointDef.call(this);
      this.type = x.e_gearJoint;
      this.joint2 = this.joint1 = null;
      this.ratio = 1;
    };
    B.b2Jacobian = function () {
      this.linearA = new p();
      this.linearB = new p();
    };
    B.prototype.SetZero = function () {
      this.linearA.SetZero();
      this.angularA = 0;
      this.linearB.SetZero();
      this.angularB = 0;
    };
    B.prototype.Set = function (a, b, d, f) {
      void 0 === b && (b = 0);
      void 0 === f && (f = 0);
      this.linearA.SetV(a);
      this.angularA = b;
      this.linearB.SetV(d);
      this.angularB = f;
    };
    B.prototype.Compute = function (a, b, d, f) {
      void 0 === b && (b = 0);
      void 0 === f && (f = 0);
      return this.linearA.x * a.x + this.linearA.y * a.y + this.angularA * b + (this.linearB.x * d.x + this.linearB.y * d.y) + this.angularB * f;
    };
    x.b2Joint = function () {
      this.m_edgeA = new T();
      this.m_edgeB = new T();
      this.m_localCenterA = new p();
      this.m_localCenterB = new p();
    };
    x.prototype.GetType = function () {
      return this.m_type;
    };
    x.prototype.GetAnchorA = function () {
      return null;
    };
    x.prototype.GetAnchorB = function () {
      return null;
    };
    x.prototype.GetReactionForce = function () {
      return null;
    };
    x.prototype.GetReactionTorque = function () {
      return 0;
    };
    x.prototype.GetBodyA = function () {
      return this.m_bodyA;
    };
    x.prototype.GetBodyB = function () {
      return this.m_bodyB;
    };
    x.prototype.GetNext = function () {
      return this.m_next;
    };
    x.prototype.GetUserData = function () {
      return this.m_userData;
    };
    x.prototype.SetUserData = function (a) {
      this.m_userData = a;
    };
    x.prototype.IsActive = function () {
      return this.m_bodyA.IsActive() && this.m_bodyB.IsActive();
    };
    x.Create = function (a) {
      var e = null;
      switch (a.type) {
        case x.e_distanceJoint:
          e = new y(a instanceof h ? a : null);
          break;
        case x.e_mouseJoint:
          e = new G(a instanceof J ? a : null);
          break;
        case x.e_prismaticJoint:
          e = new H(a instanceof Q ? a : null);
          break;
        case x.e_revoluteJoint:
          e = new I(a instanceof M ? a : null);
          break;
        case x.e_pulleyJoint:
          e = new C(a instanceof V ? a : null);
          break;
        case x.e_gearJoint:
          e = new L(a instanceof z ? a : null);
          break;
        case x.e_lineJoint:
          e = new d(a instanceof P ? a : null);
          break;
        case x.e_weldJoint:
          e = new W(a instanceof R ? a : null);
          break;
        case x.e_frictionJoint:
          e = new w(a instanceof O ? a : null);
      }
      return e;
    };
    x.Destroy = function () {};
    x.prototype.b2Joint = function (e) {
      a.b2Assert(e.bodyA != e.bodyB);
      this.m_type = e.type;
      this.m_next = this.m_prev = null;
      this.m_bodyA = e.bodyA;
      this.m_bodyB = e.bodyB;
      this.m_collideConnected = e.collideConnected;
      this.m_islandFlag = !1;
      this.m_userData = e.userData;
    };
    x.prototype.InitVelocityConstraints = function () {};
    x.prototype.SolveVelocityConstraints = function () {};
    x.prototype.FinalizeVelocityConstraints = function () {};
    x.prototype.SolvePositionConstraints = function () {
      return !1;
    };
    k.postDefs.push(function () {
      k.Dynamics.Joints.b2Joint.e_unknownJoint = 0;
      k.Dynamics.Joints.b2Joint.e_revoluteJoint = 1;
      k.Dynamics.Joints.b2Joint.e_prismaticJoint = 2;
      k.Dynamics.Joints.b2Joint.e_distanceJoint = 3;
      k.Dynamics.Joints.b2Joint.e_pulleyJoint = 4;
      k.Dynamics.Joints.b2Joint.e_mouseJoint = 5;
      k.Dynamics.Joints.b2Joint.e_gearJoint = 6;
      k.Dynamics.Joints.b2Joint.e_lineJoint = 7;
      k.Dynamics.Joints.b2Joint.e_weldJoint = 8;
      k.Dynamics.Joints.b2Joint.e_frictionJoint = 9;
      k.Dynamics.Joints.b2Joint.e_inactiveLimit = 0;
      k.Dynamics.Joints.b2Joint.e_atLowerLimit = 1;
      k.Dynamics.Joints.b2Joint.e_atUpperLimit = 2;
      k.Dynamics.Joints.b2Joint.e_equalLimits = 3;
    });
    S.b2JointDef = function () {};
    S.prototype.b2JointDef = function () {
      this.type = x.e_unknownJoint;
      this.bodyB = this.bodyA = this.userData = null;
      this.collideConnected = !1;
    };
    T.b2JointEdge = function () {};
    k.inherit(d, k.Dynamics.Joints.b2Joint);
    d.prototype.__super = k.Dynamics.Joints.b2Joint.prototype;
    d.b2LineJoint = function () {
      k.Dynamics.Joints.b2Joint.b2Joint.apply(this, arguments);
      this.m_localAnchor1 = new p();
      this.m_localAnchor2 = new p();
      this.m_localXAxis1 = new p();
      this.m_localYAxis1 = new p();
      this.m_axis = new p();
      this.m_perp = new p();
      this.m_K = new b();
      this.m_impulse = new p();
    };
    d.prototype.GetAnchorA = function () {
      return this.m_bodyA.GetWorldPoint(this.m_localAnchor1);
    };
    d.prototype.GetAnchorB = function () {
      return this.m_bodyB.GetWorldPoint(this.m_localAnchor2);
    };
    d.prototype.GetReactionForce = function (a) {
      void 0 === a && (a = 0);
      return new p(a * (this.m_impulse.x * this.m_perp.x + (this.m_motorImpulse + this.m_impulse.y) * this.m_axis.x), a * (this.m_impulse.x * this.m_perp.y + (this.m_motorImpulse + this.m_impulse.y) * this.m_axis.y));
    };
    d.prototype.GetReactionTorque = function (a) {
      void 0 === a && (a = 0);
      return a * this.m_impulse.y;
    };
    d.prototype.GetJointTranslation = function () {
      var a = this.m_bodyA,
        b = this.m_bodyB,
        d = a.GetWorldPoint(this.m_localAnchor1),
        f = b.GetWorldPoint(this.m_localAnchor2);
      b = f.x - d.x;
      d = f.y - d.y;
      a = a.GetWorldVector(this.m_localXAxis1);
      return a.x * b + a.y * d;
    };
    d.prototype.GetJointSpeed = function () {
      var a = this.m_bodyA,
        b = this.m_bodyB;
      var d = a.m_xf.R;
      var f = this.m_localAnchor1.x - a.m_sweep.localCenter.x,
        g = this.m_localAnchor1.y - a.m_sweep.localCenter.y,
        m = d.col1.x * f + d.col2.x * g;
      g = d.col1.y * f + d.col2.y * g;
      f = m;
      d = b.m_xf.R;
      var h = this.m_localAnchor2.x - b.m_sweep.localCenter.x,
        c = this.m_localAnchor2.y - b.m_sweep.localCenter.y;
      m = d.col1.x * h + d.col2.x * c;
      c = d.col1.y * h + d.col2.y * c;
      h = m;
      d = b.m_sweep.c.x + h - (a.m_sweep.c.x + f);
      m = b.m_sweep.c.y + c - (a.m_sweep.c.y + g);
      var l = a.GetWorldVector(this.m_localXAxis1),
        n = a.m_linearVelocity,
        q = b.m_linearVelocity;
      a = a.m_angularVelocity;
      b = b.m_angularVelocity;
      return d * -a * l.y + m * a * l.x + (l.x * (q.x + -b * c - n.x - -a * g) + l.y * (q.y + b * h - n.y - a * f));
    };
    d.prototype.IsLimitEnabled = function () {
      return this.m_enableLimit;
    };
    d.prototype.EnableLimit = function (a) {
      this.m_bodyA.SetAwake(!0);
      this.m_bodyB.SetAwake(!0);
      this.m_enableLimit = a;
    };
    d.prototype.GetLowerLimit = function () {
      return this.m_lowerTranslation;
    };
    d.prototype.GetUpperLimit = function () {
      return this.m_upperTranslation;
    };
    d.prototype.SetLimits = function (a, b) {
      void 0 === a && (a = 0);
      void 0 === b && (b = 0);
      this.m_bodyA.SetAwake(!0);
      this.m_bodyB.SetAwake(!0);
      this.m_lowerTranslation = a;
      this.m_upperTranslation = b;
    };
    d.prototype.IsMotorEnabled = function () {
      return this.m_enableMotor;
    };
    d.prototype.EnableMotor = function (a) {
      this.m_bodyA.SetAwake(!0);
      this.m_bodyB.SetAwake(!0);
      this.m_enableMotor = a;
    };
    d.prototype.SetMotorSpeed = function (a) {
      void 0 === a && (a = 0);
      this.m_bodyA.SetAwake(!0);
      this.m_bodyB.SetAwake(!0);
      this.m_motorSpeed = a;
    };
    d.prototype.GetMotorSpeed = function () {
      return this.m_motorSpeed;
    };
    d.prototype.SetMaxMotorForce = function (a) {
      void 0 === a && (a = 0);
      this.m_bodyA.SetAwake(!0);
      this.m_bodyB.SetAwake(!0);
      this.m_maxMotorForce = a;
    };
    d.prototype.GetMaxMotorForce = function () {
      return this.m_maxMotorForce;
    };
    d.prototype.GetMotorForce = function () {
      return this.m_motorImpulse;
    };
    d.prototype.b2LineJoint = function (a) {
      this.__super.b2Joint.call(this, a);
      this.m_localAnchor1.SetV(a.localAnchorA);
      this.m_localAnchor2.SetV(a.localAnchorB);
      this.m_localXAxis1.SetV(a.localAxisA);
      this.m_localYAxis1.x = -this.m_localXAxis1.y;
      this.m_localYAxis1.y = this.m_localXAxis1.x;
      this.m_impulse.SetZero();
      this.m_motorImpulse = this.m_motorMass = 0;
      this.m_lowerTranslation = a.lowerTranslation;
      this.m_upperTranslation = a.upperTranslation;
      this.m_maxMotorForce = a.maxMotorForce;
      this.m_motorSpeed = a.motorSpeed;
      this.m_enableLimit = a.enableLimit;
      this.m_enableMotor = a.enableMotor;
      this.m_limitState = x.e_inactiveLimit;
      this.m_axis.SetZero();
      this.m_perp.SetZero();
    };
    d.prototype.InitVelocityConstraints = function (e) {
      var b = this.m_bodyA,
        d = this.m_bodyB;
      this.m_localCenterA.SetV(b.GetLocalCenter());
      this.m_localCenterB.SetV(d.GetLocalCenter());
      var f = b.GetTransform();
      d.GetTransform();
      var g = b.m_xf.R;
      var h = this.m_localAnchor1.x - this.m_localCenterA.x,
        n = this.m_localAnchor1.y - this.m_localCenterA.y;
      var c = g.col1.x * h + g.col2.x * n;
      n = g.col1.y * h + g.col2.y * n;
      h = c;
      g = d.m_xf.R;
      var l = this.m_localAnchor2.x - this.m_localCenterB.x,
        p = this.m_localAnchor2.y - this.m_localCenterB.y;
      c = g.col1.x * l + g.col2.x * p;
      p = g.col1.y * l + g.col2.y * p;
      l = c;
      g = d.m_sweep.c.x + l - b.m_sweep.c.x - h;
      c = d.m_sweep.c.y + p - b.m_sweep.c.y - n;
      this.m_invMassA = b.m_invMass;
      this.m_invMassB = d.m_invMass;
      this.m_invIA = b.m_invI;
      this.m_invIB = d.m_invI;
      this.m_axis.SetV(m.MulMV(f.R, this.m_localXAxis1));
      this.m_a1 = (g + h) * this.m_axis.y - (c + n) * this.m_axis.x;
      this.m_a2 = l * this.m_axis.y - p * this.m_axis.x;
      this.m_motorMass = this.m_invMassA + this.m_invMassB + this.m_invIA * this.m_a1 * this.m_a1 + this.m_invIB * this.m_a2 * this.m_a2;
      this.m_motorMass = this.m_motorMass > Number.MIN_VALUE ? 1 / this.m_motorMass : 0;
      this.m_perp.SetV(m.MulMV(f.R, this.m_localYAxis1));
      this.m_s1 = (g + h) * this.m_perp.y - (c + n) * this.m_perp.x;
      this.m_s2 = l * this.m_perp.y - p * this.m_perp.x;
      f = this.m_invMassA;
      h = this.m_invMassB;
      n = this.m_invIA;
      l = this.m_invIB;
      this.m_K.col1.x = f + h + n * this.m_s1 * this.m_s1 + l * this.m_s2 * this.m_s2;
      this.m_K.col1.y = n * this.m_s1 * this.m_a1 + l * this.m_s2 * this.m_a2;
      this.m_K.col2.x = this.m_K.col1.y;
      this.m_K.col2.y = f + h + n * this.m_a1 * this.m_a1 + l * this.m_a2 * this.m_a2;
      this.m_enableLimit ? (g = this.m_axis.x * g + this.m_axis.y * c, m.Abs(this.m_upperTranslation - this.m_lowerTranslation) < 2 * a.b2_linearSlop ? this.m_limitState = x.e_equalLimits : g <= this.m_lowerTranslation ? this.m_limitState != x.e_atLowerLimit && (this.m_limitState = x.e_atLowerLimit, this.m_impulse.y = 0) : g >= this.m_upperTranslation ? this.m_limitState != x.e_atUpperLimit && (this.m_limitState = x.e_atUpperLimit, this.m_impulse.y = 0) : (this.m_limitState = x.e_inactiveLimit, this.m_impulse.y = 0)) : this.m_limitState = x.e_inactiveLimit;
      0 == this.m_enableMotor && (this.m_motorImpulse = 0);
      e.warmStarting ? (this.m_impulse.x *= e.dtRatio, this.m_impulse.y *= e.dtRatio, this.m_motorImpulse *= e.dtRatio, e = this.m_impulse.x * this.m_perp.x + (this.m_motorImpulse + this.m_impulse.y) * this.m_axis.x, g = this.m_impulse.x * this.m_perp.y + (this.m_motorImpulse + this.m_impulse.y) * this.m_axis.y, c = this.m_impulse.x * this.m_s1 + (this.m_motorImpulse + this.m_impulse.y) * this.m_a1, f = this.m_impulse.x * this.m_s2 + (this.m_motorImpulse + this.m_impulse.y) * this.m_a2, b.m_linearVelocity.x -= this.m_invMassA * e, b.m_linearVelocity.y -= this.m_invMassA * g, b.m_angularVelocity -= this.m_invIA * c, d.m_linearVelocity.x += this.m_invMassB * e, d.m_linearVelocity.y += this.m_invMassB * g, d.m_angularVelocity += this.m_invIB * f) : (this.m_impulse.SetZero(), this.m_motorImpulse = 0);
    };
    d.prototype.SolveVelocityConstraints = function (a) {
      var e = this.m_bodyA,
        b = this.m_bodyB,
        f = e.m_linearVelocity,
        d = e.m_angularVelocity,
        g = b.m_linearVelocity,
        h = b.m_angularVelocity;
      if (this.m_enableMotor && this.m_limitState != x.e_equalLimits) {
        var c = this.m_motorMass * (this.m_motorSpeed - (this.m_axis.x * (g.x - f.x) + this.m_axis.y * (g.y - f.y) + this.m_a2 * h - this.m_a1 * d));
        var l = this.m_motorImpulse;
        a = a.dt * this.m_maxMotorForce;
        this.m_motorImpulse = m.Clamp(this.m_motorImpulse + c, -a, a);
        c = this.m_motorImpulse - l;
        l = c * this.m_axis.x;
        a = c * this.m_axis.y;
        var n = c * this.m_a1;
        c *= this.m_a2;
        f.x -= this.m_invMassA * l;
        f.y -= this.m_invMassA * a;
        d -= this.m_invIA * n;
        g.x += this.m_invMassB * l;
        g.y += this.m_invMassB * a;
        h += this.m_invIB * c;
      }
      a = this.m_perp.x * (g.x - f.x) + this.m_perp.y * (g.y - f.y) + this.m_s2 * h - this.m_s1 * d;
      this.m_enableLimit && this.m_limitState != x.e_inactiveLimit ? (n = this.m_axis.x * (g.x - f.x) + this.m_axis.y * (g.y - f.y) + this.m_a2 * h - this.m_a1 * d, l = this.m_impulse.Copy(), c = this.m_K.Solve(new p(), -a, -n), this.m_impulse.Add(c), this.m_limitState == x.e_atLowerLimit ? this.m_impulse.y = m.Max(this.m_impulse.y, 0) : this.m_limitState == x.e_atUpperLimit && (this.m_impulse.y = m.Min(this.m_impulse.y, 0)), a = -a - (this.m_impulse.y - l.y) * this.m_K.col2.x, this.m_impulse.x = 0 != this.m_K.col1.x ? a / this.m_K.col1.x + l.x : l.x, c.x = this.m_impulse.x - l.x, c.y = this.m_impulse.y - l.y, l = c.x * this.m_perp.x + c.y * this.m_axis.x, a = c.x * this.m_perp.y + c.y * this.m_axis.y, n = c.x * this.m_s1 + c.y * this.m_a1, c = c.x * this.m_s2 + c.y * this.m_a2) : (c = 0 != this.m_K.col1.x ? -a / this.m_K.col1.x : 0, this.m_impulse.x += c, l = c * this.m_perp.x, a = c * this.m_perp.y, n = c * this.m_s1, c *= this.m_s2);
      f.x -= this.m_invMassA * l;
      f.y -= this.m_invMassA * a;
      d -= this.m_invIA * n;
      g.x += this.m_invMassB * l;
      g.y += this.m_invMassB * a;
      h += this.m_invIB * c;
      e.m_linearVelocity.SetV(f);
      e.m_angularVelocity = d;
      b.m_linearVelocity.SetV(g);
      b.m_angularVelocity = h;
    };
    d.prototype.SolvePositionConstraints = function () {
      var e = this.m_bodyA,
        d = this.m_bodyB,
        g = e.m_sweep.c,
        f = e.m_sweep.a,
        h = d.m_sweep.c,
        n = d.m_sweep.a,
        w = 0;
      var c = !1;
      var l = 0,
        u = b.FromAngle(f);
      var q = b.FromAngle(n);
      var t = u;
      var x = this.m_localAnchor1.x - this.m_localCenterA.x;
      var y = this.m_localAnchor1.y - this.m_localCenterA.y;
      var z = t.col1.x * x + t.col2.x * y;
      y = t.col1.y * x + t.col2.y * y;
      x = z;
      t = q;
      q = this.m_localAnchor2.x - this.m_localCenterB.x;
      var B = this.m_localAnchor2.y - this.m_localCenterB.y;
      z = t.col1.x * q + t.col2.x * B;
      B = t.col1.y * q + t.col2.y * B;
      q = z;
      t = h.x + q - g.x - x;
      z = h.y + B - g.y - y;
      if (this.m_enableLimit) {
        this.m_axis = m.MulMV(u, this.m_localXAxis1);
        this.m_a1 = (t + x) * this.m_axis.y - (z + y) * this.m_axis.x;
        this.m_a2 = q * this.m_axis.y - B * this.m_axis.x;
        var C = this.m_axis.x * t + this.m_axis.y * z;
        m.Abs(this.m_upperTranslation - this.m_lowerTranslation) < 2 * a.b2_linearSlop ? (l = m.Clamp(C, -a.b2_maxLinearCorrection, a.b2_maxLinearCorrection), w = m.Abs(C), c = !0) : C <= this.m_lowerTranslation ? (l = m.Clamp(C - this.m_lowerTranslation + a.b2_linearSlop, -a.b2_maxLinearCorrection, 0), w = this.m_lowerTranslation - C, c = !0) : C >= this.m_upperTranslation && (l = m.Clamp(C - this.m_upperTranslation + a.b2_linearSlop, 0, a.b2_maxLinearCorrection), w = C - this.m_upperTranslation, c = !0);
      }
      this.m_perp = m.MulMV(u, this.m_localYAxis1);
      this.m_s1 = (t + x) * this.m_perp.y - (z + y) * this.m_perp.x;
      this.m_s2 = q * this.m_perp.y - B * this.m_perp.x;
      u = new p();
      x = this.m_perp.x * t + this.m_perp.y * z;
      w = m.Max(w, m.Abs(x));
      c ? (c = this.m_invMassA, y = this.m_invMassB, q = this.m_invIA, B = this.m_invIB, this.m_K.col1.x = c + y + q * this.m_s1 * this.m_s1 + B * this.m_s2 * this.m_s2, this.m_K.col1.y = q * this.m_s1 * this.m_a1 + B * this.m_s2 * this.m_a2, this.m_K.col2.x = this.m_K.col1.y, this.m_K.col2.y = c + y + q * this.m_a1 * this.m_a1 + B * this.m_a2 * this.m_a2, this.m_K.Solve(u, -x, -l)) : (c = this.m_invMassA, y = this.m_invMassB, q = this.m_invIA, B = this.m_invIB, l = c + y + q * this.m_s1 * this.m_s1 + B * this.m_s2 * this.m_s2, u.x = 0 != l ? -x / l : 0, u.y = 0);
      l = u.x * this.m_perp.x + u.y * this.m_axis.x;
      c = u.x * this.m_perp.y + u.y * this.m_axis.y;
      x = u.x * this.m_s1 + u.y * this.m_a1;
      u = u.x * this.m_s2 + u.y * this.m_a2;
      g.x -= this.m_invMassA * l;
      g.y -= this.m_invMassA * c;
      f -= this.m_invIA * x;
      h.x += this.m_invMassB * l;
      h.y += this.m_invMassB * c;
      n += this.m_invIB * u;
      e.m_sweep.a = f;
      d.m_sweep.a = n;
      e.SynchronizeTransform();
      d.SynchronizeTransform();
      return w <= a.b2_linearSlop && 0 <= a.b2_angularSlop;
    };
    k.inherit(P, k.Dynamics.Joints.b2JointDef);
    P.prototype.__super = k.Dynamics.Joints.b2JointDef.prototype;
    P.b2LineJointDef = function () {
      k.Dynamics.Joints.b2JointDef.b2JointDef.apply(this, arguments);
      this.localAnchorA = new p();
      this.localAnchorB = new p();
      this.localAxisA = new p();
    };
    P.prototype.b2LineJointDef = function () {
      this.__super.b2JointDef.call(this);
      this.type = x.e_lineJoint;
      this.localAxisA.Set(1, 0);
      this.enableLimit = !1;
      this.upperTranslation = this.lowerTranslation = 0;
      this.enableMotor = !1;
      this.motorSpeed = this.maxMotorForce = 0;
    };
    P.prototype.Initialize = function (a, b, d, f) {
      this.bodyA = a;
      this.bodyB = b;
      this.localAnchorA = this.bodyA.GetLocalPoint(d);
      this.localAnchorB = this.bodyB.GetLocalPoint(d);
      this.localAxisA = this.bodyA.GetLocalVector(f);
    };
    k.inherit(G, k.Dynamics.Joints.b2Joint);
    G.prototype.__super = k.Dynamics.Joints.b2Joint.prototype;
    G.b2MouseJoint = function () {
      k.Dynamics.Joints.b2Joint.b2Joint.apply(this, arguments);
      this.K = new b();
      this.K1 = new b();
      this.K2 = new b();
      this.m_localAnchor = new p();
      this.m_target = new p();
      this.m_impulse = new p();
      this.m_mass = new b();
      this.m_C = new p();
    };
    G.prototype.GetAnchorA = function () {
      return this.m_target;
    };
    G.prototype.GetAnchorB = function () {
      return this.m_bodyB.GetWorldPoint(this.m_localAnchor);
    };
    G.prototype.GetReactionForce = function (a) {
      void 0 === a && (a = 0);
      return new p(a * this.m_impulse.x, a * this.m_impulse.y);
    };
    G.prototype.GetReactionTorque = function () {
      return 0;
    };
    G.prototype.GetTarget = function () {
      return this.m_target;
    };
    G.prototype.SetTarget = function (a) {
      0 == this.m_bodyB.IsAwake() && this.m_bodyB.SetAwake(!0);
      this.m_target = a;
    };
    G.prototype.GetMaxForce = function () {
      return this.m_maxForce;
    };
    G.prototype.SetMaxForce = function (a) {
      void 0 === a && (a = 0);
      this.m_maxForce = a;
    };
    G.prototype.GetFrequency = function () {
      return this.m_frequencyHz;
    };
    G.prototype.SetFrequency = function (a) {
      void 0 === a && (a = 0);
      this.m_frequencyHz = a;
    };
    G.prototype.GetDampingRatio = function () {
      return this.m_dampingRatio;
    };
    G.prototype.SetDampingRatio = function (a) {
      void 0 === a && (a = 0);
      this.m_dampingRatio = a;
    };
    G.prototype.b2MouseJoint = function (a) {
      this.__super.b2Joint.call(this, a);
      this.m_target.SetV(a.target);
      var b = this.m_target.x - this.m_bodyB.m_xf.position.x,
        e = this.m_target.y - this.m_bodyB.m_xf.position.y,
        f = this.m_bodyB.m_xf.R;
      this.m_localAnchor.x = b * f.col1.x + e * f.col1.y;
      this.m_localAnchor.y = b * f.col2.x + e * f.col2.y;
      this.m_maxForce = a.maxForce;
      this.m_impulse.SetZero();
      this.m_frequencyHz = a.frequencyHz;
      this.m_dampingRatio = a.dampingRatio;
      this.m_gamma = this.m_beta = 0;
    };
    G.prototype.InitVelocityConstraints = function (a) {
      var b = this.m_bodyB,
        e = b.GetMass(),
        f = 2 * Math.PI * this.m_frequencyHz,
        d = e * f * f;
      this.m_gamma = a.dt * (2 * e * this.m_dampingRatio * f + a.dt * d);
      this.m_gamma = 0 != this.m_gamma ? 1 / this.m_gamma : 0;
      this.m_beta = a.dt * d * this.m_gamma;
      d = b.m_xf.R;
      e = this.m_localAnchor.x - b.m_sweep.localCenter.x;
      f = this.m_localAnchor.y - b.m_sweep.localCenter.y;
      var g = d.col1.x * e + d.col2.x * f;
      f = d.col1.y * e + d.col2.y * f;
      e = g;
      d = b.m_invMass;
      g = b.m_invI;
      this.K1.col1.x = d;
      this.K1.col2.x = 0;
      this.K1.col1.y = 0;
      this.K1.col2.y = d;
      this.K2.col1.x = g * f * f;
      this.K2.col2.x = -g * e * f;
      this.K2.col1.y = -g * e * f;
      this.K2.col2.y = g * e * e;
      this.K.SetM(this.K1);
      this.K.AddM(this.K2);
      this.K.col1.x += this.m_gamma;
      this.K.col2.y += this.m_gamma;
      this.K.GetInverse(this.m_mass);
      this.m_C.x = b.m_sweep.c.x + e - this.m_target.x;
      this.m_C.y = b.m_sweep.c.y + f - this.m_target.y;
      b.m_angularVelocity *= .98;
      this.m_impulse.x *= a.dtRatio;
      this.m_impulse.y *= a.dtRatio;
      b.m_linearVelocity.x += d * this.m_impulse.x;
      b.m_linearVelocity.y += d * this.m_impulse.y;
      b.m_angularVelocity += g * (e * this.m_impulse.y - f * this.m_impulse.x);
    };
    G.prototype.SolveVelocityConstraints = function (a) {
      var b = this.m_bodyB;
      var e = b.m_xf.R;
      var d = this.m_localAnchor.x - b.m_sweep.localCenter.x,
        g = this.m_localAnchor.y - b.m_sweep.localCenter.y;
      var m = e.col1.x * d + e.col2.x * g;
      g = e.col1.y * d + e.col2.y * g;
      d = m;
      m = b.m_linearVelocity.x + -b.m_angularVelocity * g;
      var h = b.m_linearVelocity.y + b.m_angularVelocity * d;
      e = this.m_mass;
      m = m + this.m_beta * this.m_C.x + this.m_gamma * this.m_impulse.x;
      var c = h + this.m_beta * this.m_C.y + this.m_gamma * this.m_impulse.y;
      h = -(e.col1.x * m + e.col2.x * c);
      c = -(e.col1.y * m + e.col2.y * c);
      e = this.m_impulse.x;
      m = this.m_impulse.y;
      this.m_impulse.x += h;
      this.m_impulse.y += c;
      a = a.dt * this.m_maxForce;
      this.m_impulse.LengthSquared() > a * a && this.m_impulse.Multiply(a / this.m_impulse.Length());
      h = this.m_impulse.x - e;
      c = this.m_impulse.y - m;
      b.m_linearVelocity.x += b.m_invMass * h;
      b.m_linearVelocity.y += b.m_invMass * c;
      b.m_angularVelocity += b.m_invI * (d * c - g * h);
    };
    G.prototype.SolvePositionConstraints = function () {
      return !0;
    };
    k.inherit(J, k.Dynamics.Joints.b2JointDef);
    J.prototype.__super = k.Dynamics.Joints.b2JointDef.prototype;
    J.b2MouseJointDef = function () {
      k.Dynamics.Joints.b2JointDef.b2JointDef.apply(this, arguments);
      this.target = new p();
    };
    J.prototype.b2MouseJointDef = function () {
      this.__super.b2JointDef.call(this);
      this.type = x.e_mouseJoint;
      this.maxForce = 0;
      this.frequencyHz = 5;
      this.dampingRatio = .7;
    };
    k.inherit(H, k.Dynamics.Joints.b2Joint);
    H.prototype.__super = k.Dynamics.Joints.b2Joint.prototype;
    H.b2PrismaticJoint = function () {
      k.Dynamics.Joints.b2Joint.b2Joint.apply(this, arguments);
      this.m_localAnchor1 = new p();
      this.m_localAnchor2 = new p();
      this.m_localXAxis1 = new p();
      this.m_localYAxis1 = new p();
      this.m_axis = new p();
      this.m_perp = new p();
      this.m_K = new n();
      this.m_impulse = new g();
    };
    H.prototype.GetAnchorA = function () {
      return this.m_bodyA.GetWorldPoint(this.m_localAnchor1);
    };
    H.prototype.GetAnchorB = function () {
      return this.m_bodyB.GetWorldPoint(this.m_localAnchor2);
    };
    H.prototype.GetReactionForce = function (a) {
      void 0 === a && (a = 0);
      return new p(a * (this.m_impulse.x * this.m_perp.x + (this.m_motorImpulse + this.m_impulse.z) * this.m_axis.x), a * (this.m_impulse.x * this.m_perp.y + (this.m_motorImpulse + this.m_impulse.z) * this.m_axis.y));
    };
    H.prototype.GetReactionTorque = function (a) {
      void 0 === a && (a = 0);
      return a * this.m_impulse.y;
    };
    H.prototype.GetJointTranslation = function () {
      var a = this.m_bodyA,
        b = this.m_bodyB,
        d = a.GetWorldPoint(this.m_localAnchor1),
        f = b.GetWorldPoint(this.m_localAnchor2);
      b = f.x - d.x;
      d = f.y - d.y;
      a = a.GetWorldVector(this.m_localXAxis1);
      return a.x * b + a.y * d;
    };
    H.prototype.GetJointSpeed = function () {
      var a = this.m_bodyA,
        b = this.m_bodyB;
      var d = a.m_xf.R;
      var f = this.m_localAnchor1.x - a.m_sweep.localCenter.x,
        g = this.m_localAnchor1.y - a.m_sweep.localCenter.y,
        m = d.col1.x * f + d.col2.x * g;
      g = d.col1.y * f + d.col2.y * g;
      f = m;
      d = b.m_xf.R;
      var h = this.m_localAnchor2.x - b.m_sweep.localCenter.x,
        c = this.m_localAnchor2.y - b.m_sweep.localCenter.y;
      m = d.col1.x * h + d.col2.x * c;
      c = d.col1.y * h + d.col2.y * c;
      h = m;
      d = b.m_sweep.c.x + h - (a.m_sweep.c.x + f);
      m = b.m_sweep.c.y + c - (a.m_sweep.c.y + g);
      var l = a.GetWorldVector(this.m_localXAxis1),
        n = a.m_linearVelocity,
        q = b.m_linearVelocity;
      a = a.m_angularVelocity;
      b = b.m_angularVelocity;
      return d * -a * l.y + m * a * l.x + (l.x * (q.x + -b * c - n.x - -a * g) + l.y * (q.y + b * h - n.y - a * f));
    };
    H.prototype.IsLimitEnabled = function () {
      return this.m_enableLimit;
    };
    H.prototype.EnableLimit = function (a) {
      this.m_bodyA.SetAwake(!0);
      this.m_bodyB.SetAwake(!0);
      this.m_enableLimit = a;
    };
    H.prototype.GetLowerLimit = function () {
      return this.m_lowerTranslation;
    };
    H.prototype.GetUpperLimit = function () {
      return this.m_upperTranslation;
    };
    H.prototype.SetLimits = function (a, b) {
      void 0 === a && (a = 0);
      void 0 === b && (b = 0);
      this.m_bodyA.SetAwake(!0);
      this.m_bodyB.SetAwake(!0);
      this.m_lowerTranslation = a;
      this.m_upperTranslation = b;
    };
    H.prototype.IsMotorEnabled = function () {
      return this.m_enableMotor;
    };
    H.prototype.EnableMotor = function (a) {
      this.m_bodyA.SetAwake(!0);
      this.m_bodyB.SetAwake(!0);
      this.m_enableMotor = a;
    };
    H.prototype.SetMotorSpeed = function (a) {
      void 0 === a && (a = 0);
      this.m_bodyA.SetAwake(!0);
      this.m_bodyB.SetAwake(!0);
      this.m_motorSpeed = a;
    };
    H.prototype.GetMotorSpeed = function () {
      return this.m_motorSpeed;
    };
    H.prototype.SetMaxMotorForce = function (a) {
      void 0 === a && (a = 0);
      this.m_bodyA.SetAwake(!0);
      this.m_bodyB.SetAwake(!0);
      this.m_maxMotorForce = a;
    };
    H.prototype.GetMotorForce = function () {
      return this.m_motorImpulse;
    };
    H.prototype.b2PrismaticJoint = function (a) {
      this.__super.b2Joint.call(this, a);
      this.m_localAnchor1.SetV(a.localAnchorA);
      this.m_localAnchor2.SetV(a.localAnchorB);
      this.m_localXAxis1.SetV(a.localAxisA);
      this.m_localYAxis1.x = -this.m_localXAxis1.y;
      this.m_localYAxis1.y = this.m_localXAxis1.x;
      this.m_refAngle = a.referenceAngle;
      this.m_impulse.SetZero();
      this.m_motorImpulse = this.m_motorMass = 0;
      this.m_lowerTranslation = a.lowerTranslation;
      this.m_upperTranslation = a.upperTranslation;
      this.m_maxMotorForce = a.maxMotorForce;
      this.m_motorSpeed = a.motorSpeed;
      this.m_enableLimit = a.enableLimit;
      this.m_enableMotor = a.enableMotor;
      this.m_limitState = x.e_inactiveLimit;
      this.m_axis.SetZero();
      this.m_perp.SetZero();
    };
    H.prototype.InitVelocityConstraints = function (b) {
      var e = this.m_bodyA,
        d = this.m_bodyB;
      this.m_localCenterA.SetV(e.GetLocalCenter());
      this.m_localCenterB.SetV(d.GetLocalCenter());
      var f = e.GetTransform();
      d.GetTransform();
      var g = e.m_xf.R;
      var h = this.m_localAnchor1.x - this.m_localCenterA.x,
        n = this.m_localAnchor1.y - this.m_localCenterA.y;
      var c = g.col1.x * h + g.col2.x * n;
      n = g.col1.y * h + g.col2.y * n;
      h = c;
      g = d.m_xf.R;
      var l = this.m_localAnchor2.x - this.m_localCenterB.x,
        p = this.m_localAnchor2.y - this.m_localCenterB.y;
      c = g.col1.x * l + g.col2.x * p;
      p = g.col1.y * l + g.col2.y * p;
      l = c;
      g = d.m_sweep.c.x + l - e.m_sweep.c.x - h;
      c = d.m_sweep.c.y + p - e.m_sweep.c.y - n;
      this.m_invMassA = e.m_invMass;
      this.m_invMassB = d.m_invMass;
      this.m_invIA = e.m_invI;
      this.m_invIB = d.m_invI;
      this.m_axis.SetV(m.MulMV(f.R, this.m_localXAxis1));
      this.m_a1 = (g + h) * this.m_axis.y - (c + n) * this.m_axis.x;
      this.m_a2 = l * this.m_axis.y - p * this.m_axis.x;
      this.m_motorMass = this.m_invMassA + this.m_invMassB + this.m_invIA * this.m_a1 * this.m_a1 + this.m_invIB * this.m_a2 * this.m_a2;
      this.m_motorMass > Number.MIN_VALUE && (this.m_motorMass = 1 / this.m_motorMass);
      this.m_perp.SetV(m.MulMV(f.R, this.m_localYAxis1));
      this.m_s1 = (g + h) * this.m_perp.y - (c + n) * this.m_perp.x;
      this.m_s2 = l * this.m_perp.y - p * this.m_perp.x;
      f = this.m_invMassA;
      h = this.m_invMassB;
      n = this.m_invIA;
      l = this.m_invIB;
      this.m_K.col1.x = f + h + n * this.m_s1 * this.m_s1 + l * this.m_s2 * this.m_s2;
      this.m_K.col1.y = n * this.m_s1 + l * this.m_s2;
      this.m_K.col1.z = n * this.m_s1 * this.m_a1 + l * this.m_s2 * this.m_a2;
      this.m_K.col2.x = this.m_K.col1.y;
      this.m_K.col2.y = n + l;
      this.m_K.col2.z = n * this.m_a1 + l * this.m_a2;
      this.m_K.col3.x = this.m_K.col1.z;
      this.m_K.col3.y = this.m_K.col2.z;
      this.m_K.col3.z = f + h + n * this.m_a1 * this.m_a1 + l * this.m_a2 * this.m_a2;
      this.m_enableLimit ? (g = this.m_axis.x * g + this.m_axis.y * c, m.Abs(this.m_upperTranslation - this.m_lowerTranslation) < 2 * a.b2_linearSlop ? this.m_limitState = x.e_equalLimits : g <= this.m_lowerTranslation ? this.m_limitState != x.e_atLowerLimit && (this.m_limitState = x.e_atLowerLimit, this.m_impulse.z = 0) : g >= this.m_upperTranslation ? this.m_limitState != x.e_atUpperLimit && (this.m_limitState = x.e_atUpperLimit, this.m_impulse.z = 0) : (this.m_limitState = x.e_inactiveLimit, this.m_impulse.z = 0)) : this.m_limitState = x.e_inactiveLimit;
      0 == this.m_enableMotor && (this.m_motorImpulse = 0);
      b.warmStarting ? (this.m_impulse.x *= b.dtRatio, this.m_impulse.y *= b.dtRatio, this.m_motorImpulse *= b.dtRatio, b = this.m_impulse.x * this.m_perp.x + (this.m_motorImpulse + this.m_impulse.z) * this.m_axis.x, g = this.m_impulse.x * this.m_perp.y + (this.m_motorImpulse + this.m_impulse.z) * this.m_axis.y, c = this.m_impulse.x * this.m_s1 + this.m_impulse.y + (this.m_motorImpulse + this.m_impulse.z) * this.m_a1, f = this.m_impulse.x * this.m_s2 + this.m_impulse.y + (this.m_motorImpulse + this.m_impulse.z) * this.m_a2, e.m_linearVelocity.x -= this.m_invMassA * b, e.m_linearVelocity.y -= this.m_invMassA * g, e.m_angularVelocity -= this.m_invIA * c, d.m_linearVelocity.x += this.m_invMassB * b, d.m_linearVelocity.y += this.m_invMassB * g, d.m_angularVelocity += this.m_invIB * f) : (this.m_impulse.SetZero(), this.m_motorImpulse = 0);
    };
    H.prototype.SolveVelocityConstraints = function (a) {
      var b = this.m_bodyA,
        e = this.m_bodyB,
        d = b.m_linearVelocity,
        h = b.m_angularVelocity,
        n = e.m_linearVelocity,
        w = e.m_angularVelocity;
      if (this.m_enableMotor && this.m_limitState != x.e_equalLimits) {
        var c = this.m_motorMass * (this.m_motorSpeed - (this.m_axis.x * (n.x - d.x) + this.m_axis.y * (n.y - d.y) + this.m_a2 * w - this.m_a1 * h));
        var l = this.m_motorImpulse;
        a = a.dt * this.m_maxMotorForce;
        this.m_motorImpulse = m.Clamp(this.m_motorImpulse + c, -a, a);
        c = this.m_motorImpulse - l;
        l = c * this.m_axis.x;
        a = c * this.m_axis.y;
        var u = c * this.m_a1;
        c *= this.m_a2;
        d.x -= this.m_invMassA * l;
        d.y -= this.m_invMassA * a;
        h -= this.m_invIA * u;
        n.x += this.m_invMassB * l;
        n.y += this.m_invMassB * a;
        w += this.m_invIB * c;
      }
      u = this.m_perp.x * (n.x - d.x) + this.m_perp.y * (n.y - d.y) + this.m_s2 * w - this.m_s1 * h;
      a = w - h;
      this.m_enableLimit && this.m_limitState != x.e_inactiveLimit ? (c = this.m_axis.x * (n.x - d.x) + this.m_axis.y * (n.y - d.y) + this.m_a2 * w - this.m_a1 * h, l = this.m_impulse.Copy(), c = this.m_K.Solve33(new g(), -u, -a, -c), this.m_impulse.Add(c), this.m_limitState == x.e_atLowerLimit ? this.m_impulse.z = m.Max(this.m_impulse.z, 0) : this.m_limitState == x.e_atUpperLimit && (this.m_impulse.z = m.Min(this.m_impulse.z, 0)), u = -u - (this.m_impulse.z - l.z) * this.m_K.col3.x, a = -a - (this.m_impulse.z - l.z) * this.m_K.col3.y, a = this.m_K.Solve22(new p(), u, a), a.x += l.x, a.y += l.y, this.m_impulse.x = a.x, this.m_impulse.y = a.y, c.x = this.m_impulse.x - l.x, c.y = this.m_impulse.y - l.y, c.z = this.m_impulse.z - l.z, l = c.x * this.m_perp.x + c.z * this.m_axis.x, a = c.x * this.m_perp.y + c.z * this.m_axis.y, u = c.x * this.m_s1 + c.y + c.z * this.m_a1, c = c.x * this.m_s2 + c.y + c.z * this.m_a2) : (c = this.m_K.Solve22(new p(), -u, -a), this.m_impulse.x += c.x, this.m_impulse.y += c.y, l = c.x * this.m_perp.x, a = c.x * this.m_perp.y, u = c.x * this.m_s1 + c.y, c = c.x * this.m_s2 + c.y);
      d.x -= this.m_invMassA * l;
      d.y -= this.m_invMassA * a;
      h -= this.m_invIA * u;
      n.x += this.m_invMassB * l;
      n.y += this.m_invMassB * a;
      w += this.m_invIB * c;
      b.m_linearVelocity.SetV(d);
      b.m_angularVelocity = h;
      e.m_linearVelocity.SetV(n);
      e.m_angularVelocity = w;
    };
    H.prototype.SolvePositionConstraints = function () {
      var e = this.m_bodyA,
        d = this.m_bodyB,
        h = e.m_sweep.c,
        f = e.m_sweep.a,
        n = d.m_sweep.c,
        A = d.m_sweep.a,
        w = 0;
      var c = !1;
      var l = 0,
        u = b.FromAngle(f),
        q = b.FromAngle(A);
      var t = u;
      var x = this.m_localAnchor1.x - this.m_localCenterA.x;
      var y = this.m_localAnchor1.y - this.m_localCenterA.y;
      var z = t.col1.x * x + t.col2.x * y;
      y = t.col1.y * x + t.col2.y * y;
      x = z;
      t = q;
      q = this.m_localAnchor2.x - this.m_localCenterB.x;
      var B = this.m_localAnchor2.y - this.m_localCenterB.y;
      z = t.col1.x * q + t.col2.x * B;
      B = t.col1.y * q + t.col2.y * B;
      q = z;
      t = n.x + q - h.x - x;
      z = n.y + B - h.y - y;
      if (this.m_enableLimit) {
        this.m_axis = m.MulMV(u, this.m_localXAxis1);
        this.m_a1 = (t + x) * this.m_axis.y - (z + y) * this.m_axis.x;
        this.m_a2 = q * this.m_axis.y - B * this.m_axis.x;
        var C = this.m_axis.x * t + this.m_axis.y * z;
        m.Abs(this.m_upperTranslation - this.m_lowerTranslation) < 2 * a.b2_linearSlop ? (l = m.Clamp(C, -a.b2_maxLinearCorrection, a.b2_maxLinearCorrection), w = m.Abs(C), c = !0) : C <= this.m_lowerTranslation ? (l = m.Clamp(C - this.m_lowerTranslation + a.b2_linearSlop, -a.b2_maxLinearCorrection, 0), w = this.m_lowerTranslation - C, c = !0) : C >= this.m_upperTranslation && (l = m.Clamp(C - this.m_upperTranslation + a.b2_linearSlop, 0, a.b2_maxLinearCorrection), w = C - this.m_upperTranslation, c = !0);
      }
      this.m_perp = m.MulMV(u, this.m_localYAxis1);
      this.m_s1 = (t + x) * this.m_perp.y - (z + y) * this.m_perp.x;
      this.m_s2 = q * this.m_perp.y - B * this.m_perp.x;
      u = new g();
      y = this.m_perp.x * t + this.m_perp.y * z;
      q = A - f - this.m_refAngle;
      w = m.Max(w, m.Abs(y));
      x = m.Abs(q);
      c ? (c = this.m_invMassA, B = this.m_invMassB, t = this.m_invIA, z = this.m_invIB, this.m_K.col1.x = c + B + t * this.m_s1 * this.m_s1 + z * this.m_s2 * this.m_s2, this.m_K.col1.y = t * this.m_s1 + z * this.m_s2, this.m_K.col1.z = t * this.m_s1 * this.m_a1 + z * this.m_s2 * this.m_a2, this.m_K.col2.x = this.m_K.col1.y, this.m_K.col2.y = t + z, this.m_K.col2.z = t * this.m_a1 + z * this.m_a2, this.m_K.col3.x = this.m_K.col1.z, this.m_K.col3.y = this.m_K.col2.z, this.m_K.col3.z = c + B + t * this.m_a1 * this.m_a1 + z * this.m_a2 * this.m_a2, this.m_K.Solve33(u, -y, -q, -l)) : (c = this.m_invMassA, B = this.m_invMassB, t = this.m_invIA, z = this.m_invIB, l = t * this.m_s1 + z * this.m_s2, C = t + z, this.m_K.col1.Set(c + B + t * this.m_s1 * this.m_s1 + z * this.m_s2 * this.m_s2, l, 0), this.m_K.col2.Set(l, C, 0), l = this.m_K.Solve22(new p(), -y, -q), u.x = l.x, u.y = l.y, u.z = 0);
      l = u.x * this.m_perp.x + u.z * this.m_axis.x;
      c = u.x * this.m_perp.y + u.z * this.m_axis.y;
      y = u.x * this.m_s1 + u.y + u.z * this.m_a1;
      u = u.x * this.m_s2 + u.y + u.z * this.m_a2;
      h.x -= this.m_invMassA * l;
      h.y -= this.m_invMassA * c;
      f -= this.m_invIA * y;
      n.x += this.m_invMassB * l;
      n.y += this.m_invMassB * c;
      A += this.m_invIB * u;
      e.m_sweep.a = f;
      d.m_sweep.a = A;
      e.SynchronizeTransform();
      d.SynchronizeTransform();
      return w <= a.b2_linearSlop && x <= a.b2_angularSlop;
    };
    k.inherit(Q, k.Dynamics.Joints.b2JointDef);
    Q.prototype.__super = k.Dynamics.Joints.b2JointDef.prototype;
    Q.b2PrismaticJointDef = function () {
      k.Dynamics.Joints.b2JointDef.b2JointDef.apply(this, arguments);
      this.localAnchorA = new p();
      this.localAnchorB = new p();
      this.localAxisA = new p();
    };
    Q.prototype.b2PrismaticJointDef = function () {
      this.__super.b2JointDef.call(this);
      this.type = x.e_prismaticJoint;
      this.localAxisA.Set(1, 0);
      this.referenceAngle = 0;
      this.enableLimit = !1;
      this.upperTranslation = this.lowerTranslation = 0;
      this.enableMotor = !1;
      this.motorSpeed = this.maxMotorForce = 0;
    };
    Q.prototype.Initialize = function (a, b, d, f) {
      this.bodyA = a;
      this.bodyB = b;
      this.localAnchorA = this.bodyA.GetLocalPoint(d);
      this.localAnchorB = this.bodyB.GetLocalPoint(d);
      this.localAxisA = this.bodyA.GetLocalVector(f);
      this.referenceAngle = this.bodyB.GetAngle() - this.bodyA.GetAngle();
    };
    k.inherit(C, k.Dynamics.Joints.b2Joint);
    C.prototype.__super = k.Dynamics.Joints.b2Joint.prototype;
    C.b2PulleyJoint = function () {
      k.Dynamics.Joints.b2Joint.b2Joint.apply(this, arguments);
      this.m_groundAnchor1 = new p();
      this.m_groundAnchor2 = new p();
      this.m_localAnchor1 = new p();
      this.m_localAnchor2 = new p();
      this.m_u1 = new p();
      this.m_u2 = new p();
    };
    C.prototype.GetAnchorA = function () {
      return this.m_bodyA.GetWorldPoint(this.m_localAnchor1);
    };
    C.prototype.GetAnchorB = function () {
      return this.m_bodyB.GetWorldPoint(this.m_localAnchor2);
    };
    C.prototype.GetReactionForce = function (a) {
      void 0 === a && (a = 0);
      return new p(a * this.m_impulse * this.m_u2.x, a * this.m_impulse * this.m_u2.y);
    };
    C.prototype.GetReactionTorque = function () {
      return 0;
    };
    C.prototype.GetGroundAnchorA = function () {
      var a = this.m_ground.m_xf.position.Copy();
      a.Add(this.m_groundAnchor1);
      return a;
    };
    C.prototype.GetGroundAnchorB = function () {
      var a = this.m_ground.m_xf.position.Copy();
      a.Add(this.m_groundAnchor2);
      return a;
    };
    C.prototype.GetLength1 = function () {
      var a = this.m_bodyA.GetWorldPoint(this.m_localAnchor1),
        b = a.x - (this.m_ground.m_xf.position.x + this.m_groundAnchor1.x);
      a = a.y - (this.m_ground.m_xf.position.y + this.m_groundAnchor1.y);
      return Math.sqrt(b * b + a * a);
    };
    C.prototype.GetLength2 = function () {
      var a = this.m_bodyB.GetWorldPoint(this.m_localAnchor2),
        b = a.x - (this.m_ground.m_xf.position.x + this.m_groundAnchor2.x);
      a = a.y - (this.m_ground.m_xf.position.y + this.m_groundAnchor2.y);
      return Math.sqrt(b * b + a * a);
    };
    C.prototype.GetRatio = function () {
      return this.m_ratio;
    };
    C.prototype.b2PulleyJoint = function (a) {
      this.__super.b2Joint.call(this, a);
      this.m_ground = this.m_bodyA.m_world.m_groundBody;
      this.m_groundAnchor1.x = a.groundAnchorA.x - this.m_ground.m_xf.position.x;
      this.m_groundAnchor1.y = a.groundAnchorA.y - this.m_ground.m_xf.position.y;
      this.m_groundAnchor2.x = a.groundAnchorB.x - this.m_ground.m_xf.position.x;
      this.m_groundAnchor2.y = a.groundAnchorB.y - this.m_ground.m_xf.position.y;
      this.m_localAnchor1.SetV(a.localAnchorA);
      this.m_localAnchor2.SetV(a.localAnchorB);
      this.m_ratio = a.ratio;
      this.m_constant = a.lengthA + this.m_ratio * a.lengthB;
      this.m_maxLength1 = m.Min(a.maxLengthA, this.m_constant - this.m_ratio * C.b2_minPulleyLength);
      this.m_maxLength2 = m.Min(a.maxLengthB, (this.m_constant - C.b2_minPulleyLength) / this.m_ratio);
      this.m_limitImpulse2 = this.m_limitImpulse1 = this.m_impulse = 0;
    };
    C.prototype.InitVelocityConstraints = function (b) {
      var e = this.m_bodyA,
        d = this.m_bodyB;
      var f = e.m_xf.R;
      var g = this.m_localAnchor1.x - e.m_sweep.localCenter.x,
        m = this.m_localAnchor1.y - e.m_sweep.localCenter.y,
        h = f.col1.x * g + f.col2.x * m;
      m = f.col1.y * g + f.col2.y * m;
      g = h;
      f = d.m_xf.R;
      var c = this.m_localAnchor2.x - d.m_sweep.localCenter.x,
        l = this.m_localAnchor2.y - d.m_sweep.localCenter.y;
      h = f.col1.x * c + f.col2.x * l;
      l = f.col1.y * c + f.col2.y * l;
      c = h;
      f = d.m_sweep.c.x + c;
      h = d.m_sweep.c.y + l;
      var n = this.m_ground.m_xf.position.x + this.m_groundAnchor2.x,
        q = this.m_ground.m_xf.position.y + this.m_groundAnchor2.y;
      this.m_u1.Set(e.m_sweep.c.x + g - (this.m_ground.m_xf.position.x + this.m_groundAnchor1.x), e.m_sweep.c.y + m - (this.m_ground.m_xf.position.y + this.m_groundAnchor1.y));
      this.m_u2.Set(f - n, h - q);
      f = this.m_u1.Length();
      h = this.m_u2.Length();
      f > a.b2_linearSlop ? this.m_u1.Multiply(1 / f) : this.m_u1.SetZero();
      h > a.b2_linearSlop ? this.m_u2.Multiply(1 / h) : this.m_u2.SetZero();
      0 < this.m_constant - f - this.m_ratio * h ? (this.m_state = x.e_inactiveLimit, this.m_impulse = 0) : this.m_state = x.e_atUpperLimit;
      f < this.m_maxLength1 ? (this.m_limitState1 = x.e_inactiveLimit, this.m_limitImpulse1 = 0) : this.m_limitState1 = x.e_atUpperLimit;
      h < this.m_maxLength2 ? (this.m_limitState2 = x.e_inactiveLimit, this.m_limitImpulse2 = 0) : this.m_limitState2 = x.e_atUpperLimit;
      f = g * this.m_u1.y - m * this.m_u1.x;
      h = c * this.m_u2.y - l * this.m_u2.x;
      this.m_limitMass1 = e.m_invMass + e.m_invI * f * f;
      this.m_limitMass2 = d.m_invMass + d.m_invI * h * h;
      this.m_pulleyMass = this.m_limitMass1 + this.m_ratio * this.m_ratio * this.m_limitMass2;
      this.m_limitMass1 = 1 / this.m_limitMass1;
      this.m_limitMass2 = 1 / this.m_limitMass2;
      this.m_pulleyMass = 1 / this.m_pulleyMass;
      b.warmStarting ? (this.m_impulse *= b.dtRatio, this.m_limitImpulse1 *= b.dtRatio, this.m_limitImpulse2 *= b.dtRatio, b = (-this.m_impulse - this.m_limitImpulse1) * this.m_u1.x, f = (-this.m_impulse - this.m_limitImpulse1) * this.m_u1.y, h = (-this.m_ratio * this.m_impulse - this.m_limitImpulse2) * this.m_u2.x, n = (-this.m_ratio * this.m_impulse - this.m_limitImpulse2) * this.m_u2.y, e.m_linearVelocity.x += e.m_invMass * b, e.m_linearVelocity.y += e.m_invMass * f, e.m_angularVelocity += e.m_invI * (g * f - m * b), d.m_linearVelocity.x += d.m_invMass * h, d.m_linearVelocity.y += d.m_invMass * n, d.m_angularVelocity += d.m_invI * (c * n - l * h)) : this.m_limitImpulse2 = this.m_limitImpulse1 = this.m_impulse = 0;
    };
    C.prototype.SolveVelocityConstraints = function () {
      var a = this.m_bodyA,
        b = this.m_bodyB;
      var d = a.m_xf.R;
      var f = this.m_localAnchor1.x - a.m_sweep.localCenter.x,
        g = this.m_localAnchor1.y - a.m_sweep.localCenter.y,
        h = d.col1.x * f + d.col2.x * g;
      g = d.col1.y * f + d.col2.y * g;
      f = h;
      d = b.m_xf.R;
      var n = this.m_localAnchor2.x - b.m_sweep.localCenter.x,
        c = this.m_localAnchor2.y - b.m_sweep.localCenter.y;
      h = d.col1.x * n + d.col2.x * c;
      c = d.col1.y * n + d.col2.y * c;
      n = h;
      if (this.m_state == x.e_atUpperLimit) {
        d = a.m_linearVelocity.x + -a.m_angularVelocity * g;
        h = a.m_linearVelocity.y + a.m_angularVelocity * f;
        var l = b.m_linearVelocity.x + -b.m_angularVelocity * c;
        var p = b.m_linearVelocity.y + b.m_angularVelocity * n;
        d = -(this.m_u1.x * d + this.m_u1.y * h) - this.m_ratio * (this.m_u2.x * l + this.m_u2.y * p);
        p = this.m_pulleyMass * -d;
        d = this.m_impulse;
        this.m_impulse = m.Max(0, this.m_impulse + p);
        p = this.m_impulse - d;
        d = -p * this.m_u1.x;
        h = -p * this.m_u1.y;
        l = -this.m_ratio * p * this.m_u2.x;
        p = -this.m_ratio * p * this.m_u2.y;
        a.m_linearVelocity.x += a.m_invMass * d;
        a.m_linearVelocity.y += a.m_invMass * h;
        a.m_angularVelocity += a.m_invI * (f * h - g * d);
        b.m_linearVelocity.x += b.m_invMass * l;
        b.m_linearVelocity.y += b.m_invMass * p;
        b.m_angularVelocity += b.m_invI * (n * p - c * l);
      }
      this.m_limitState1 == x.e_atUpperLimit && (d = a.m_linearVelocity.x + -a.m_angularVelocity * g, h = a.m_linearVelocity.y + a.m_angularVelocity * f, d = -(this.m_u1.x * d + this.m_u1.y * h), p = -this.m_limitMass1 * d, d = this.m_limitImpulse1, this.m_limitImpulse1 = m.Max(0, this.m_limitImpulse1 + p), p = this.m_limitImpulse1 - d, d = -p * this.m_u1.x, h = -p * this.m_u1.y, a.m_linearVelocity.x += a.m_invMass * d, a.m_linearVelocity.y += a.m_invMass * h, a.m_angularVelocity += a.m_invI * (f * h - g * d));
      this.m_limitState2 == x.e_atUpperLimit && (l = b.m_linearVelocity.x + -b.m_angularVelocity * c, p = b.m_linearVelocity.y + b.m_angularVelocity * n, d = -(this.m_u2.x * l + this.m_u2.y * p), p = -this.m_limitMass2 * d, d = this.m_limitImpulse2, this.m_limitImpulse2 = m.Max(0, this.m_limitImpulse2 + p), p = this.m_limitImpulse2 - d, l = -p * this.m_u2.x, p = -p * this.m_u2.y, b.m_linearVelocity.x += b.m_invMass * l, b.m_linearVelocity.y += b.m_invMass * p, b.m_angularVelocity += b.m_invI * (n * p - c * l));
    };
    C.prototype.SolvePositionConstraints = function () {
      var b = this.m_bodyA,
        d = this.m_bodyB,
        g = this.m_ground.m_xf.position.x + this.m_groundAnchor1.x,
        f = this.m_ground.m_xf.position.y + this.m_groundAnchor1.y,
        h = this.m_ground.m_xf.position.x + this.m_groundAnchor2.x,
        n = this.m_ground.m_xf.position.y + this.m_groundAnchor2.y,
        p = 0;
      if (this.m_state == x.e_atUpperLimit) {
        var c = b.m_xf.R;
        var l = this.m_localAnchor1.x - b.m_sweep.localCenter.x;
        var u = this.m_localAnchor1.y - b.m_sweep.localCenter.y;
        var q = c.col1.x * l + c.col2.x * u;
        u = c.col1.y * l + c.col2.y * u;
        l = q;
        c = d.m_xf.R;
        var t = this.m_localAnchor2.x - d.m_sweep.localCenter.x;
        var w = this.m_localAnchor2.y - d.m_sweep.localCenter.y;
        q = c.col1.x * t + c.col2.x * w;
        w = c.col1.y * t + c.col2.y * w;
        t = q;
        c = b.m_sweep.c.x + l;
        q = b.m_sweep.c.y + u;
        var y = d.m_sweep.c.x + t;
        var z = d.m_sweep.c.y + w;
        this.m_u1.Set(c - g, q - f);
        this.m_u2.Set(y - h, z - n);
        c = this.m_u1.Length();
        q = this.m_u2.Length();
        c > a.b2_linearSlop ? this.m_u1.Multiply(1 / c) : this.m_u1.SetZero();
        q > a.b2_linearSlop ? this.m_u2.Multiply(1 / q) : this.m_u2.SetZero();
        c = this.m_constant - c - this.m_ratio * q;
        p = m.Max(p, -c);
        c = m.Clamp(c + a.b2_linearSlop, -a.b2_maxLinearCorrection, 0);
        z = -this.m_pulleyMass * c;
        c = -z * this.m_u1.x;
        q = -z * this.m_u1.y;
        y = -this.m_ratio * z * this.m_u2.x;
        z = -this.m_ratio * z * this.m_u2.y;
        b.m_sweep.c.x += b.m_invMass * c;
        b.m_sweep.c.y += b.m_invMass * q;
        b.m_sweep.a += b.m_invI * (l * q - u * c);
        d.m_sweep.c.x += d.m_invMass * y;
        d.m_sweep.c.y += d.m_invMass * z;
        d.m_sweep.a += d.m_invI * (t * z - w * y);
        b.SynchronizeTransform();
        d.SynchronizeTransform();
      }
      this.m_limitState1 == x.e_atUpperLimit && (c = b.m_xf.R, l = this.m_localAnchor1.x - b.m_sweep.localCenter.x, u = this.m_localAnchor1.y - b.m_sweep.localCenter.y, q = c.col1.x * l + c.col2.x * u, u = c.col1.y * l + c.col2.y * u, l = q, c = b.m_sweep.c.x + l, q = b.m_sweep.c.y + u, this.m_u1.Set(c - g, q - f), c = this.m_u1.Length(), c > a.b2_linearSlop ? (this.m_u1.x *= 1 / c, this.m_u1.y *= 1 / c) : this.m_u1.SetZero(), c = this.m_maxLength1 - c, p = m.Max(p, -c), c = m.Clamp(c + a.b2_linearSlop, -a.b2_maxLinearCorrection, 0), z = -this.m_limitMass1 * c, c = -z * this.m_u1.x, q = -z * this.m_u1.y, b.m_sweep.c.x += b.m_invMass * c, b.m_sweep.c.y += b.m_invMass * q, b.m_sweep.a += b.m_invI * (l * q - u * c), b.SynchronizeTransform());
      this.m_limitState2 == x.e_atUpperLimit && (c = d.m_xf.R, t = this.m_localAnchor2.x - d.m_sweep.localCenter.x, w = this.m_localAnchor2.y - d.m_sweep.localCenter.y, q = c.col1.x * t + c.col2.x * w, w = c.col1.y * t + c.col2.y * w, t = q, y = d.m_sweep.c.x + t, z = d.m_sweep.c.y + w, this.m_u2.Set(y - h, z - n), q = this.m_u2.Length(), q > a.b2_linearSlop ? (this.m_u2.x *= 1 / q, this.m_u2.y *= 1 / q) : this.m_u2.SetZero(), c = this.m_maxLength2 - q, p = m.Max(p, -c), c = m.Clamp(c + a.b2_linearSlop, -a.b2_maxLinearCorrection, 0), z = -this.m_limitMass2 * c, y = -z * this.m_u2.x, z = -z * this.m_u2.y, d.m_sweep.c.x += d.m_invMass * y, d.m_sweep.c.y += d.m_invMass * z, d.m_sweep.a += d.m_invI * (t * z - w * y), d.SynchronizeTransform());
      return p < a.b2_linearSlop;
    };
    k.postDefs.push(function () {
      k.Dynamics.Joints.b2PulleyJoint.b2_minPulleyLength = 2;
    });
    k.inherit(V, k.Dynamics.Joints.b2JointDef);
    V.prototype.__super = k.Dynamics.Joints.b2JointDef.prototype;
    V.b2PulleyJointDef = function () {
      k.Dynamics.Joints.b2JointDef.b2JointDef.apply(this, arguments);
      this.groundAnchorA = new p();
      this.groundAnchorB = new p();
      this.localAnchorA = new p();
      this.localAnchorB = new p();
    };
    V.prototype.b2PulleyJointDef = function () {
      this.__super.b2JointDef.call(this);
      this.type = x.e_pulleyJoint;
      this.groundAnchorA.Set(-1, 1);
      this.groundAnchorB.Set(1, 1);
      this.localAnchorA.Set(-1, 0);
      this.localAnchorB.Set(1, 0);
      this.maxLengthB = this.lengthB = this.maxLengthA = this.lengthA = 0;
      this.ratio = 1;
      this.collideConnected = !0;
    };
    V.prototype.Initialize = function (a, b, d, f, g, m, h) {
      void 0 === h && (h = 0);
      this.bodyA = a;
      this.bodyB = b;
      this.groundAnchorA.SetV(d);
      this.groundAnchorB.SetV(f);
      this.localAnchorA = this.bodyA.GetLocalPoint(g);
      this.localAnchorB = this.bodyB.GetLocalPoint(m);
      a = g.x - d.x;
      d = g.y - d.y;
      this.lengthA = Math.sqrt(a * a + d * d);
      d = m.x - f.x;
      f = m.y - f.y;
      this.lengthB = Math.sqrt(d * d + f * f);
      this.ratio = h;
      h = this.lengthA + this.ratio * this.lengthB;
      this.maxLengthA = h - this.ratio * C.b2_minPulleyLength;
      this.maxLengthB = (h - C.b2_minPulleyLength) / this.ratio;
    };
    k.inherit(I, k.Dynamics.Joints.b2Joint);
    I.prototype.__super = k.Dynamics.Joints.b2Joint.prototype;
    I.b2RevoluteJoint = function () {
      k.Dynamics.Joints.b2Joint.b2Joint.apply(this, arguments);
      this.K = new b();
      this.K1 = new b();
      this.K2 = new b();
      this.K3 = new b();
      this.impulse3 = new g();
      this.impulse2 = new p();
      this.reduced = new p();
      this.m_localAnchor1 = new p();
      this.m_localAnchor2 = new p();
      this.m_impulse = new g();
      this.m_mass = new n();
    };
    I.prototype.GetAnchorA = function () {
      return this.m_bodyA.GetWorldPoint(this.m_localAnchor1);
    };
    I.prototype.GetAnchorB = function () {
      return this.m_bodyB.GetWorldPoint(this.m_localAnchor2);
    };
    I.prototype.GetReactionForce = function (a) {
      void 0 === a && (a = 0);
      return new p(a * this.m_impulse.x, a * this.m_impulse.y);
    };
    I.prototype.GetReactionTorque = function (a) {
      void 0 === a && (a = 0);
      return a * this.m_impulse.z;
    };
    I.prototype.GetJointAngle = function () {
      return this.m_bodyB.m_sweep.a - this.m_bodyA.m_sweep.a - this.m_referenceAngle;
    };
    I.prototype.GetJointSpeed = function () {
      return this.m_bodyB.m_angularVelocity - this.m_bodyA.m_angularVelocity;
    };
    I.prototype.IsLimitEnabled = function () {
      return this.m_enableLimit;
    };
    I.prototype.EnableLimit = function (a) {
      this.m_enableLimit = a;
    };
    I.prototype.GetLowerLimit = function () {
      return this.m_lowerAngle;
    };
    I.prototype.GetUpperLimit = function () {
      return this.m_upperAngle;
    };
    I.prototype.SetLimits = function (a, b) {
      void 0 === a && (a = 0);
      void 0 === b && (b = 0);
      this.m_lowerAngle = a;
      this.m_upperAngle = b;
    };
    I.prototype.IsMotorEnabled = function () {
      this.m_bodyA.SetAwake(!0);
      this.m_bodyB.SetAwake(!0);
      return this.m_enableMotor;
    };
    I.prototype.EnableMotor = function (a) {
      this.m_enableMotor = a;
    };
    I.prototype.SetMotorSpeed = function (a) {
      void 0 === a && (a = 0);
      this.m_bodyA.SetAwake(!0);
      this.m_bodyB.SetAwake(!0);
      this.m_motorSpeed = a;
    };
    I.prototype.GetMotorSpeed = function () {
      return this.m_motorSpeed;
    };
    I.prototype.SetMaxMotorTorque = function (a) {
      void 0 === a && (a = 0);
      this.m_maxMotorTorque = a;
    };
    I.prototype.GetMotorTorque = function () {
      return this.m_maxMotorTorque;
    };
    I.prototype.b2RevoluteJoint = function (a) {
      this.__super.b2Joint.call(this, a);
      this.m_localAnchor1.SetV(a.localAnchorA);
      this.m_localAnchor2.SetV(a.localAnchorB);
      this.m_referenceAngle = a.referenceAngle;
      this.m_impulse.SetZero();
      this.m_motorImpulse = 0;
      this.m_lowerAngle = a.lowerAngle;
      this.m_upperAngle = a.upperAngle;
      this.m_maxMotorTorque = a.maxMotorTorque;
      this.m_motorSpeed = a.motorSpeed;
      this.m_enableLimit = a.enableLimit;
      this.m_enableMotor = a.enableMotor;
      this.m_limitState = x.e_inactiveLimit;
    };
    I.prototype.InitVelocityConstraints = function (b) {
      var e = this.m_bodyA,
        d = this.m_bodyB;
      var f = e.m_xf.R;
      var g = this.m_localAnchor1.x - e.m_sweep.localCenter.x,
        h = this.m_localAnchor1.y - e.m_sweep.localCenter.y;
      var n = f.col1.x * g + f.col2.x * h;
      h = f.col1.y * g + f.col2.y * h;
      g = n;
      f = d.m_xf.R;
      var c = this.m_localAnchor2.x - d.m_sweep.localCenter.x,
        l = this.m_localAnchor2.y - d.m_sweep.localCenter.y;
      n = f.col1.x * c + f.col2.x * l;
      l = f.col1.y * c + f.col2.y * l;
      c = n;
      f = e.m_invMass;
      n = d.m_invMass;
      var p = e.m_invI,
        q = d.m_invI;
      this.m_mass.col1.x = f + n + h * h * p + l * l * q;
      this.m_mass.col2.x = -h * g * p - l * c * q;
      this.m_mass.col3.x = -h * p - l * q;
      this.m_mass.col1.y = this.m_mass.col2.x;
      this.m_mass.col2.y = f + n + g * g * p + c * c * q;
      this.m_mass.col3.y = g * p + c * q;
      this.m_mass.col1.z = this.m_mass.col3.x;
      this.m_mass.col2.z = this.m_mass.col3.y;
      this.m_mass.col3.z = p + q;
      this.m_motorMass = 1 / (p + q);
      0 == this.m_enableMotor && (this.m_motorImpulse = 0);
      if (this.m_enableLimit) {
        var t = d.m_sweep.a - e.m_sweep.a - this.m_referenceAngle;
        m.Abs(this.m_upperAngle - this.m_lowerAngle) < 2 * a.b2_angularSlop ? this.m_limitState = x.e_equalLimits : t <= this.m_lowerAngle ? (this.m_limitState != x.e_atLowerLimit && (this.m_impulse.z = 0), this.m_limitState = x.e_atLowerLimit) : t >= this.m_upperAngle ? (this.m_limitState != x.e_atUpperLimit && (this.m_impulse.z = 0), this.m_limitState = x.e_atUpperLimit) : (this.m_limitState = x.e_inactiveLimit, this.m_impulse.z = 0);
      } else this.m_limitState = x.e_inactiveLimit;
      b.warmStarting ? (this.m_impulse.x *= b.dtRatio, this.m_impulse.y *= b.dtRatio, this.m_motorImpulse *= b.dtRatio, b = this.m_impulse.x, t = this.m_impulse.y, e.m_linearVelocity.x -= f * b, e.m_linearVelocity.y -= f * t, e.m_angularVelocity -= p * (g * t - h * b + this.m_motorImpulse + this.m_impulse.z), d.m_linearVelocity.x += n * b, d.m_linearVelocity.y += n * t, d.m_angularVelocity += q * (c * t - l * b + this.m_motorImpulse + this.m_impulse.z)) : (this.m_impulse.SetZero(), this.m_motorImpulse = 0);
    };
    I.prototype.SolveVelocityConstraints = function (a) {
      var b = this.m_bodyA,
        e = this.m_bodyB,
        d = b.m_linearVelocity,
        g = b.m_angularVelocity,
        h = e.m_linearVelocity,
        n = e.m_angularVelocity,
        c = b.m_invMass,
        l = e.m_invMass,
        p = b.m_invI,
        q = e.m_invI;
      if (this.m_enableMotor && this.m_limitState != x.e_equalLimits) {
        var t = this.m_motorMass * -(n - g - this.m_motorSpeed);
        var w = this.m_motorImpulse;
        a = a.dt * this.m_maxMotorTorque;
        this.m_motorImpulse = m.Clamp(this.m_motorImpulse + t, -a, a);
        t = this.m_motorImpulse - w;
        g -= p * t;
        n += q * t;
      }
      if (this.m_enableLimit && this.m_limitState != x.e_inactiveLimit) {
        var y = b.m_xf.R;
        t = this.m_localAnchor1.x - b.m_sweep.localCenter.x;
        w = this.m_localAnchor1.y - b.m_sweep.localCenter.y;
        var z = y.col1.x * t + y.col2.x * w;
        w = y.col1.y * t + y.col2.y * w;
        t = z;
        y = e.m_xf.R;
        a = this.m_localAnchor2.x - e.m_sweep.localCenter.x;
        var B = this.m_localAnchor2.y - e.m_sweep.localCenter.y;
        z = y.col1.x * a + y.col2.x * B;
        B = y.col1.y * a + y.col2.y * B;
        a = z;
        z = h.x + -n * B - d.x - -g * w;
        var C = h.y + n * a - d.y - g * t;
        this.m_mass.Solve33(this.impulse3, -z, -C, -(n - g));
        this.m_limitState == x.e_equalLimits ? this.m_impulse.Add(this.impulse3) : this.m_limitState == x.e_atLowerLimit ? (y = this.m_impulse.z + this.impulse3.z, 0 > y && (this.m_mass.Solve22(this.reduced, -z, -C), this.impulse3.x = this.reduced.x, this.impulse3.y = this.reduced.y, this.impulse3.z = -this.m_impulse.z, this.m_impulse.x += this.reduced.x, this.m_impulse.y += this.reduced.y, this.m_impulse.z = 0)) : this.m_limitState == x.e_atUpperLimit && (y = this.m_impulse.z + this.impulse3.z, 0 < y && (this.m_mass.Solve22(this.reduced, -z, -C), this.impulse3.x = this.reduced.x, this.impulse3.y = this.reduced.y, this.impulse3.z = -this.m_impulse.z, this.m_impulse.x += this.reduced.x, this.m_impulse.y += this.reduced.y, this.m_impulse.z = 0));
        d.x -= c * this.impulse3.x;
        d.y -= c * this.impulse3.y;
        g -= p * (t * this.impulse3.y - w * this.impulse3.x + this.impulse3.z);
        h.x += l * this.impulse3.x;
        h.y += l * this.impulse3.y;
        n += q * (a * this.impulse3.y - B * this.impulse3.x + this.impulse3.z);
      } else y = b.m_xf.R, t = this.m_localAnchor1.x - b.m_sweep.localCenter.x, w = this.m_localAnchor1.y - b.m_sweep.localCenter.y, z = y.col1.x * t + y.col2.x * w, w = y.col1.y * t + y.col2.y * w, t = z, y = e.m_xf.R, a = this.m_localAnchor2.x - e.m_sweep.localCenter.x, B = this.m_localAnchor2.y - e.m_sweep.localCenter.y, z = y.col1.x * a + y.col2.x * B, B = y.col1.y * a + y.col2.y * B, a = z, this.m_mass.Solve22(this.impulse2, -(h.x + -n * B - d.x - -g * w), -(h.y + n * a - d.y - g * t)), this.m_impulse.x += this.impulse2.x, this.m_impulse.y += this.impulse2.y, d.x -= c * this.impulse2.x, d.y -= c * this.impulse2.y, g -= p * (t * this.impulse2.y - w * this.impulse2.x), h.x += l * this.impulse2.x, h.y += l * this.impulse2.y, n += q * (a * this.impulse2.y - B * this.impulse2.x);
      b.m_linearVelocity.SetV(d);
      b.m_angularVelocity = g;
      e.m_linearVelocity.SetV(h);
      e.m_angularVelocity = n;
    };
    I.prototype.SolvePositionConstraints = function () {
      var b = this.m_bodyA,
        d = this.m_bodyB,
        g = 0;
      if (this.m_enableLimit && this.m_limitState != x.e_inactiveLimit) {
        var f = d.m_sweep.a - b.m_sweep.a - this.m_referenceAngle;
        var h = 0;
        this.m_limitState == x.e_equalLimits ? (f = m.Clamp(f - this.m_lowerAngle, -a.b2_maxAngularCorrection, a.b2_maxAngularCorrection), h = -this.m_motorMass * f, g = m.Abs(f)) : this.m_limitState == x.e_atLowerLimit ? (f -= this.m_lowerAngle, g = -f, f = m.Clamp(f + a.b2_angularSlop, -a.b2_maxAngularCorrection, 0), h = -this.m_motorMass * f) : this.m_limitState == x.e_atUpperLimit && (g = f -= this.m_upperAngle, f = m.Clamp(f - a.b2_angularSlop, 0, a.b2_maxAngularCorrection), h = -this.m_motorMass * f);
        b.m_sweep.a -= b.m_invI * h;
        d.m_sweep.a += d.m_invI * h;
        b.SynchronizeTransform();
        d.SynchronizeTransform();
      }
      var n = b.m_xf.R;
      h = this.m_localAnchor1.x - b.m_sweep.localCenter.x;
      f = this.m_localAnchor1.y - b.m_sweep.localCenter.y;
      var p = n.col1.x * h + n.col2.x * f;
      f = n.col1.y * h + n.col2.y * f;
      h = p;
      n = d.m_xf.R;
      var c = this.m_localAnchor2.x - d.m_sweep.localCenter.x,
        l = this.m_localAnchor2.y - d.m_sweep.localCenter.y;
      p = n.col1.x * c + n.col2.x * l;
      l = n.col1.y * c + n.col2.y * l;
      c = p;
      var u = d.m_sweep.c.x + c - b.m_sweep.c.x - h;
      var q = d.m_sweep.c.y + l - b.m_sweep.c.y - f;
      var t = u * u + q * q;
      n = Math.sqrt(t);
      p = b.m_invMass;
      var w = d.m_invMass,
        y = b.m_invI,
        z = d.m_invI,
        B = 10 * a.b2_linearSlop;
      t > B * B && (t = 1 / (p + w), u = t * -u, q = t * -q, b.m_sweep.c.x -= .5 * p * u, b.m_sweep.c.y -= .5 * p * q, d.m_sweep.c.x += .5 * w * u, d.m_sweep.c.y += .5 * w * q, u = d.m_sweep.c.x + c - b.m_sweep.c.x - h, q = d.m_sweep.c.y + l - b.m_sweep.c.y - f);
      this.K1.col1.x = p + w;
      this.K1.col2.x = 0;
      this.K1.col1.y = 0;
      this.K1.col2.y = p + w;
      this.K2.col1.x = y * f * f;
      this.K2.col2.x = -y * h * f;
      this.K2.col1.y = -y * h * f;
      this.K2.col2.y = y * h * h;
      this.K3.col1.x = z * l * l;
      this.K3.col2.x = -z * c * l;
      this.K3.col1.y = -z * c * l;
      this.K3.col2.y = z * c * c;
      this.K.SetM(this.K1);
      this.K.AddM(this.K2);
      this.K.AddM(this.K3);
      this.K.Solve(I.tImpulse, -u, -q);
      u = I.tImpulse.x;
      q = I.tImpulse.y;
      b.m_sweep.c.x -= b.m_invMass * u;
      b.m_sweep.c.y -= b.m_invMass * q;
      b.m_sweep.a -= b.m_invI * (h * q - f * u);
      d.m_sweep.c.x += d.m_invMass * u;
      d.m_sweep.c.y += d.m_invMass * q;
      d.m_sweep.a += d.m_invI * (c * q - l * u);
      b.SynchronizeTransform();
      d.SynchronizeTransform();
      return n <= a.b2_linearSlop && g <= a.b2_angularSlop;
    };
    k.postDefs.push(function () {
      k.Dynamics.Joints.b2RevoluteJoint.tImpulse = new p();
    });
    k.inherit(M, k.Dynamics.Joints.b2JointDef);
    M.prototype.__super = k.Dynamics.Joints.b2JointDef.prototype;
    M.b2RevoluteJointDef = function () {
      k.Dynamics.Joints.b2JointDef.b2JointDef.apply(this, arguments);
      this.localAnchorA = new p();
      this.localAnchorB = new p();
    };
    M.prototype.b2RevoluteJointDef = function () {
      this.__super.b2JointDef.call(this);
      this.type = x.e_revoluteJoint;
      this.localAnchorA.Set(0, 0);
      this.localAnchorB.Set(0, 0);
      this.motorSpeed = this.maxMotorTorque = this.upperAngle = this.lowerAngle = this.referenceAngle = 0;
      this.enableMotor = this.enableLimit = !1;
    };
    M.prototype.Initialize = function (a, b, d) {
      this.bodyA = a;
      this.bodyB = b;
      this.localAnchorA = this.bodyA.GetLocalPoint(d);
      this.localAnchorB = this.bodyB.GetLocalPoint(d);
      this.referenceAngle = this.bodyB.GetAngle() - this.bodyA.GetAngle();
    };
    k.inherit(W, k.Dynamics.Joints.b2Joint);
    W.prototype.__super = k.Dynamics.Joints.b2Joint.prototype;
    W.b2WeldJoint = function () {
      k.Dynamics.Joints.b2Joint.b2Joint.apply(this, arguments);
      this.m_localAnchorA = new p();
      this.m_localAnchorB = new p();
      this.m_impulse = new g();
      this.m_mass = new n();
    };
    W.prototype.GetAnchorA = function () {
      return this.m_bodyA.GetWorldPoint(this.m_localAnchorA);
    };
    W.prototype.GetAnchorB = function () {
      return this.m_bodyB.GetWorldPoint(this.m_localAnchorB);
    };
    W.prototype.GetReactionForce = function (a) {
      void 0 === a && (a = 0);
      return new p(a * this.m_impulse.x, a * this.m_impulse.y);
    };
    W.prototype.GetReactionTorque = function (a) {
      void 0 === a && (a = 0);
      return a * this.m_impulse.z;
    };
    W.prototype.b2WeldJoint = function (a) {
      this.__super.b2Joint.call(this, a);
      this.m_localAnchorA.SetV(a.localAnchorA);
      this.m_localAnchorB.SetV(a.localAnchorB);
      this.m_referenceAngle = a.referenceAngle;
      this.m_impulse.SetZero();
      this.m_mass = new n();
    };
    W.prototype.InitVelocityConstraints = function (a) {
      var b = this.m_bodyA,
        d = this.m_bodyB;
      var e = b.m_xf.R;
      var g = this.m_localAnchorA.x - b.m_sweep.localCenter.x,
        m = this.m_localAnchorA.y - b.m_sweep.localCenter.y;
      var h = e.col1.x * g + e.col2.x * m;
      m = e.col1.y * g + e.col2.y * m;
      g = h;
      e = d.m_xf.R;
      var c = this.m_localAnchorB.x - d.m_sweep.localCenter.x,
        l = this.m_localAnchorB.y - d.m_sweep.localCenter.y;
      h = e.col1.x * c + e.col2.x * l;
      l = e.col1.y * c + e.col2.y * l;
      c = h;
      e = b.m_invMass;
      h = d.m_invMass;
      var n = b.m_invI,
        p = d.m_invI;
      this.m_mass.col1.x = e + h + m * m * n + l * l * p;
      this.m_mass.col2.x = -m * g * n - l * c * p;
      this.m_mass.col3.x = -m * n - l * p;
      this.m_mass.col1.y = this.m_mass.col2.x;
      this.m_mass.col2.y = e + h + g * g * n + c * c * p;
      this.m_mass.col3.y = g * n + c * p;
      this.m_mass.col1.z = this.m_mass.col3.x;
      this.m_mass.col2.z = this.m_mass.col3.y;
      this.m_mass.col3.z = n + p;
      a.warmStarting ? (this.m_impulse.x *= a.dtRatio, this.m_impulse.y *= a.dtRatio, this.m_impulse.z *= a.dtRatio, b.m_linearVelocity.x -= e * this.m_impulse.x, b.m_linearVelocity.y -= e * this.m_impulse.y, b.m_angularVelocity -= n * (g * this.m_impulse.y - m * this.m_impulse.x + this.m_impulse.z), d.m_linearVelocity.x += h * this.m_impulse.x, d.m_linearVelocity.y += h * this.m_impulse.y, d.m_angularVelocity += p * (c * this.m_impulse.y - l * this.m_impulse.x + this.m_impulse.z)) : this.m_impulse.SetZero();
    };
    W.prototype.SolveVelocityConstraints = function () {
      var a = this.m_bodyA,
        b = this.m_bodyB,
        d = a.m_linearVelocity,
        f = a.m_angularVelocity,
        m = b.m_linearVelocity,
        h = b.m_angularVelocity,
        n = a.m_invMass,
        c = b.m_invMass,
        l = a.m_invI,
        p = b.m_invI;
      var q = a.m_xf.R;
      var t = this.m_localAnchorA.x - a.m_sweep.localCenter.x,
        w = this.m_localAnchorA.y - a.m_sweep.localCenter.y;
      var y = q.col1.x * t + q.col2.x * w;
      w = q.col1.y * t + q.col2.y * w;
      t = y;
      q = b.m_xf.R;
      var x = this.m_localAnchorB.x - b.m_sweep.localCenter.x,
        z = this.m_localAnchorB.y - b.m_sweep.localCenter.y;
      y = q.col1.x * x + q.col2.x * z;
      z = q.col1.y * x + q.col2.y * z;
      x = y;
      q = m.x - h * z - d.x + f * w;
      y = m.y + h * x - d.y - f * t;
      var B = h - f,
        C = new g();
      this.m_mass.Solve33(C, -q, -y, -B);
      this.m_impulse.Add(C);
      d.x -= n * C.x;
      d.y -= n * C.y;
      f -= l * (t * C.y - w * C.x + C.z);
      m.x += c * C.x;
      m.y += c * C.y;
      h += p * (x * C.y - z * C.x + C.z);
      a.m_angularVelocity = f;
      b.m_angularVelocity = h;
    };
    W.prototype.SolvePositionConstraints = function () {
      var b = this.m_bodyA,
        d = this.m_bodyB;
      var h = b.m_xf.R;
      var f = this.m_localAnchorA.x - b.m_sweep.localCenter.x,
        n = this.m_localAnchorA.y - b.m_sweep.localCenter.y;
      var p = h.col1.x * f + h.col2.x * n;
      n = h.col1.y * f + h.col2.y * n;
      f = p;
      h = d.m_xf.R;
      var w = this.m_localAnchorB.x - d.m_sweep.localCenter.x,
        c = this.m_localAnchorB.y - d.m_sweep.localCenter.y;
      p = h.col1.x * w + h.col2.x * c;
      c = h.col1.y * w + h.col2.y * c;
      w = p;
      h = b.m_invMass;
      p = d.m_invMass;
      var l = b.m_invI,
        u = d.m_invI,
        q = d.m_sweep.c.x + w - b.m_sweep.c.x - f,
        t = d.m_sweep.c.y + c - b.m_sweep.c.y - n,
        y = d.m_sweep.a - b.m_sweep.a - this.m_referenceAngle,
        x = 10 * a.b2_linearSlop,
        z = Math.sqrt(q * q + t * t),
        B = m.Abs(y);
      z > x && (l *= 1, u *= 1);
      this.m_mass.col1.x = h + p + n * n * l + c * c * u;
      this.m_mass.col2.x = -n * f * l - c * w * u;
      this.m_mass.col3.x = -n * l - c * u;
      this.m_mass.col1.y = this.m_mass.col2.x;
      this.m_mass.col2.y = h + p + f * f * l + w * w * u;
      this.m_mass.col3.y = f * l + w * u;
      this.m_mass.col1.z = this.m_mass.col3.x;
      this.m_mass.col2.z = this.m_mass.col3.y;
      this.m_mass.col3.z = l + u;
      x = new g();
      this.m_mass.Solve33(x, -q, -t, -y);
      b.m_sweep.c.x -= h * x.x;
      b.m_sweep.c.y -= h * x.y;
      b.m_sweep.a -= l * (f * x.y - n * x.x + x.z);
      d.m_sweep.c.x += p * x.x;
      d.m_sweep.c.y += p * x.y;
      d.m_sweep.a += u * (w * x.y - c * x.x + x.z);
      b.SynchronizeTransform();
      d.SynchronizeTransform();
      return z <= a.b2_linearSlop && B <= a.b2_angularSlop;
    };
    k.inherit(R, k.Dynamics.Joints.b2JointDef);
    R.prototype.__super = k.Dynamics.Joints.b2JointDef.prototype;
    R.b2WeldJointDef = function () {
      k.Dynamics.Joints.b2JointDef.b2JointDef.apply(this, arguments);
      this.localAnchorA = new p();
      this.localAnchorB = new p();
    };
    R.prototype.b2WeldJointDef = function () {
      this.__super.b2JointDef.call(this);
      this.type = x.e_weldJoint;
      this.referenceAngle = 0;
    };
    R.prototype.Initialize = function (a, b, d) {
      this.bodyA = a;
      this.bodyB = b;
      this.localAnchorA.SetV(this.bodyA.GetLocalPoint(d));
      this.localAnchorB.SetV(this.bodyB.GetLocalPoint(d));
      this.referenceAngle = this.bodyB.GetAngle() - this.bodyA.GetAngle();
    };
  })();
  (function () {
    var a = k.Dynamics.b2DebugDraw;
    a.b2DebugDraw = function () {
      this.m_xformScale = this.m_fillAlpha = this.m_alpha = this.m_lineThickness = this.m_drawScale = 1;
      var a = this;
      this.m_sprite = {
        graphics: {
          clear: function () {
            a.m_ctx.clearRect(0, 0, a.m_ctx.canvas.width, a.m_ctx.canvas.height);
          }
        }
      };
    };
    a.prototype._color = function (a, n) {
      return "rgba(" + ((a & 16711680) >> 16) + "," + ((a & 65280) >> 8) + "," + (a & 255) + "," + n + ")";
    };
    a.prototype.b2DebugDraw = function () {
      this.m_drawFlags = 0;
    };
    a.prototype.SetFlags = function (a) {
      void 0 === a && (a = 0);
      this.m_drawFlags = a;
    };
    a.prototype.GetFlags = function () {
      return this.m_drawFlags;
    };
    a.prototype.AppendFlags = function (a) {
      void 0 === a && (a = 0);
      this.m_drawFlags |= a;
    };
    a.prototype.ClearFlags = function (a) {
      void 0 === a && (a = 0);
      this.m_drawFlags &= ~a;
    };
    a.prototype.SetSprite = function (a) {
      this.m_ctx = a;
    };
    a.prototype.GetSprite = function () {
      return this.m_ctx;
    };
    a.prototype.SetDrawScale = function (a) {
      void 0 === a && (a = 0);
      this.m_drawScale = a;
    };
    a.prototype.GetDrawScale = function () {
      return this.m_drawScale;
    };
    a.prototype.SetLineThickness = function (a) {
      void 0 === a && (a = 0);
      this.m_lineThickness = a;
      this.m_ctx.strokeWidth = a;
    };
    a.prototype.GetLineThickness = function () {
      return this.m_lineThickness;
    };
    a.prototype.SetAlpha = function (a) {
      void 0 === a && (a = 0);
      this.m_alpha = a;
    };
    a.prototype.GetAlpha = function () {
      return this.m_alpha;
    };
    a.prototype.SetFillAlpha = function (a) {
      void 0 === a && (a = 0);
      this.m_fillAlpha = a;
    };
    a.prototype.GetFillAlpha = function () {
      return this.m_fillAlpha;
    };
    a.prototype.SetXFormScale = function (a) {
      void 0 === a && (a = 0);
      this.m_xformScale = a;
    };
    a.prototype.GetXFormScale = function () {
      return this.m_xformScale;
    };
    a.prototype.DrawPolygon = function (a, n, m) {
      if (n) {
        var b = this.m_ctx,
          g = this.m_drawScale;
        b.beginPath();
        b.strokeStyle = this._color(m.color, this.m_alpha);
        b.moveTo(a[0].x * g, a[0].y * g);
        for (m = 1; m < n; m++) b.lineTo(a[m].x * g, a[m].y * g);
        b.lineTo(a[0].x * g, a[0].y * g);
        b.closePath();
        b.stroke();
      }
    };
    a.prototype.DrawSolidPolygon = function (a, n, m) {
      if (n) {
        var b = this.m_ctx,
          g = this.m_drawScale;
        b.beginPath();
        b.strokeStyle = this._color(m.color, this.m_alpha);
        b.fillStyle = this._color(m.color, this.m_fillAlpha);
        b.moveTo(a[0].x * g, a[0].y * g);
        for (m = 1; m < n; m++) b.lineTo(a[m].x * g, a[m].y * g);
        b.lineTo(a[0].x * g, a[0].y * g);
        b.closePath();
        b.fill();
        b.stroke();
      }
    };
    a.prototype.DrawCircle = function (a, n, m) {
      if (n) {
        var b = this.m_ctx,
          g = this.m_drawScale;
        b.beginPath();
        b.strokeStyle = this._color(m.color, this.m_alpha);
        b.arc(a.x * g, a.y * g, n * g, 0, 2 * Math.PI, !0);
        b.closePath();
        b.stroke();
      }
    };
    a.prototype.DrawSolidCircle = function (a, n, m, p) {
      if (n) {
        var b = this.m_ctx,
          y = this.m_drawScale,
          h = a.x * y,
          w = a.y * y;
        b.moveTo(0, 0);
        b.beginPath();
        b.strokeStyle = this._color(p.color, this.m_alpha);
        b.fillStyle = this._color(p.color, this.m_fillAlpha);
        b.arc(h, w, n * y, 0, 2 * Math.PI, !0);
        b.moveTo(h, w);
        b.lineTo((a.x + m.x * n) * y, (a.y + m.y * n) * y);
        b.closePath();
        b.fill();
        b.stroke();
      }
    };
    a.prototype.DrawSegment = function (a, n, m) {
      var b = this.m_ctx,
        g = this.m_drawScale;
      b.strokeStyle = this._color(m.color, this.m_alpha);
      b.beginPath();
      b.moveTo(a.x * g, a.y * g);
      b.lineTo(n.x * g, n.y * g);
      b.closePath();
      b.stroke();
    };
    a.prototype.DrawTransform = function (a) {
      var b = this.m_ctx,
        m = this.m_drawScale;
      b.beginPath();
      b.strokeStyle = this._color(16711680, this.m_alpha);
      b.moveTo(a.position.x * m, a.position.y * m);
      b.lineTo((a.position.x + this.m_xformScale * a.R.col1.x) * m, (a.position.y + this.m_xformScale * a.R.col1.y) * m);
      b.strokeStyle = this._color(65280, this.m_alpha);
      b.moveTo(a.position.x * m, a.position.y * m);
      b.lineTo((a.position.x + this.m_xformScale * a.R.col2.x) * m, (a.position.y + this.m_xformScale * a.R.col2.y) * m);
      b.closePath();
      b.stroke();
    };
  })();
  var aa;
  for (aa = 0; aa < k.postDefs.length; ++aa) k.postDefs[aa]();
  delete k.postDefs;
  var U = {};
  U.Vec2 = k.Common.Math.b2Vec2;
  U.Transform = k.Common.Math.b2Transform;
  U.Math = k.Common.Math.b2Math;
  U.BodyDef = k.Dynamics.b2BodyDef;
  U.Body = k.Dynamics.b2Body;
  U.FixtureDef = k.Dynamics.b2FixtureDef;
  U.Fixture = k.Dynamics.b2Fixture;
  U.World = k.Dynamics.b2World;
  U.MassData = k.Collision.Shapes.b2MassData;
  U.PolygonShape = k.Collision.Shapes.b2PolygonShape;
  U.CircleShape = k.Collision.Shapes.b2CircleShape;
  U.DebugDraw = k.Dynamics.b2DebugDraw;
  var X = {
      shared: {}
    },
    Y = {
      waiting: [],
      reset: function () {
        Y.waiting = [];
      },
      after: function (a, b) {
        Y.waiting.push({
          remaining: a,
          callback: b
        });
      },
      step: function (a, b, n) {
        Y.waiting.push({
          total: a,
          remaining: a,
          callback: n,
          step: b
        });
      },
      stepReverse: function (a, b, n) {
        Y.waiting.push({
          total: a,
          remaining: a,
          callback: n,
          step: b,
          reverse: !0
        });
      },
      onFrame: function (a) {
        for (let b = 0, n; n = Y.waiting[b]; b++) {
          n.remaining -= a;
          0 > n.remaining && (n.remaining = 0);
          if (n.step) {
            let a = n.remaining / n.total;
            n.reverse || (a = 1 - a);
            n.step(a);
          }
          0 >= n.remaining && (n.callback(), Y.waiting.splice(b--, 1));
        }
      }
    };
  X.shared.Coordinator = Y;
  X.shared.Gameover = class {
    constructor(a, b = !1) {
      this.game = a;
      this._hasPlayExtra = "boolean" === typeof b && b;
    }
    show(a, b) {
      window.santaApp.fire("game-stop", {
        score: a || this.game && this.game.scoreboard && this.game.scoreboard.score || 0,
        level: b || 0,
        hasPlayExtra: this._hasPlayExtra
      });
    }
  };
  X.shared.utils = function () {
    class a {
      constructor(a) {
        this.value = a;
      }
      change(a) {
        const b = this.value !== a;
        this.value = a;
        return b;
      }
      moveToTarget(a, n) {
        let b = +this.value;
        if (this.value !== b) throw new TypeError("SmartValue does not contain a number");
        b < a ? b = Math.min(a, b + n) : b > a && (b = Math.max(a, b - n));
        this.value = b;
        return this;
      }
    }
    return {
      animWithClass: function (a, n, m) {
        a.length || (a = [a]);
        a = Array.prototype.slice.call(a);
        a.forEach(a => {
          a.classList.add(n);
          const b = () => {
            a.classList.remove(n);
            a.removeEventListener("animationend", b);
            a.removeEventListener("transitionend", b);
            m && (m(), m = null);
          };
          a.addEventListener("animationend", b);
          a.addEventListener("transitionend", b);
        });
      },
      unwrapElement: function (a) {
        return a instanceof Node ? a : a[0] || null;
      },
      computedTransform: function (a) {
        const b = window.getComputedStyle(a);
        let m;
        ["", "-webkit-", "-moz-", "-ms-", "-o-"].some(a => {
          a = b.getPropertyValue(a + "transform");
          if (!a) return !1;
          m = a;
          return !0;
        });
        if ("none" === m) return {
          x: 0,
          y: 0,
          rotate: 0
        };
        let p;
        try {
          p = m.split("(")[1].split(")")[0].split(",").map(a => +a);
        } catch (g) {
          throw new TypeError("Couldn't split transform, expected matrix(...)");
        }
        return {
          x: p[4],
          y: p[5],
          rotate: 180 / Math.PI * Math.atan2(p[1], p[0])
        };
      },
      onWebAnimationFinished: function (a, n) {
        const b = a.finished;
        b && b.then ? b.then(n) : a.addEventListener("finish", n, !1);
      },
      playerFinished: function (a) {
        return !a || "finished" === a.playState;
      },
      get touchEnabled() {
        return "standalone" in navigator || window.matchMedia("(pointer: coarse)").matches ? !0 : window.matchMedia("(pointer: fine)").matches ? !1 : "ontouchstart" in window || window.DocumentTouch && document instanceof window.DocumentTouch;
      },
      SmartValue: a
    };
  }();
  X.shared.LevelUp = ba;
  function ba(a, b, n) {
    this.bgElem = $(b);
    this.numberElem = $(n);
    this.onResizeBound_ = this.onResize_.bind(this);
    $(window).on("resize", this.onResizeBound_);
    this.onResize_();
  }
  ba.prototype.dispose = function () {
    $(window).off("resize", this.onResizeBound_);
  };
  ba.prototype.onResize_ = function () {
    var a = window.innerWidth,
      b = window.innerHeight;
    this.bgBorderWidth = a;
    this.bgElem.css({
      width: 2 * a,
      height: 2 * a,
      left: -.5 * a,
      top: -(a - b / 2)
    });
  };
  ba.prototype.numberHidden_ = function () {
    this.numberElem.removeClass("show hide");
    this.bgElem.removeClass("is-visible");
  };
  ba.prototype.numberShown_ = function () {
    ca(this.numberElem, "transitionend", .5, this.numberHidden_.bind(this));
    this.numberElem.addClass("hide");
    this.bgElem.css("border-width", 0);
    window.santaApp.fire("sound-trigger", "level_transition_open");
  };
  ba.prototype.show = function (a, b) {
    this.bgElem.addClass("is-visible");
    ca(this.bgElem, "transitionend", 1, b);
    this.bgElem.css("border-width", this.bgBorderWidth);
    ca(this.numberElem, "animationend", 1.5, this.numberShown_.bind(this));
    this.numberElem.text("" + a).addClass("show");
    window.santaApp.fire("sound-trigger", "level_transition_close");
  };
  function ca(a, b, n, m) {
    function p() {
      g || (g = !0, a.removeEventListener(b, p), m && m());
    }
    a = X.shared.utils.unwrapElement(a);
    var g = !1;
    a.addEventListener(b, p);
    window.setTimeout(p, 1E3 * n);
  }
  X.shared.pools = function () {
    const a = [];
    return {
      mixin(b, n) {
        function m(a) {
          n.fixed || 0 !== b.pool_.length || b.pool(a);
        }
        function p(a, b) {
          a && a.onInit.apply(a, Array.prototype.slice.call(b, 1));
          return a || null;
        }
        n = n || {};
        b.pool_ = [];
        a.push(b);
        b.pop = function (a) {
          m(a);
          const g = b.pool_.shift();
          return p(g, arguments);
        };
        b.popRandom = function (a) {
          m(a);
          const g = Math.floor(Math.random() * b.pool_.length),
            h = b.pool_[g],
            n = b.pool_.pop();
          n && h !== n && (b.pool_[g] = n);
          return p(h, arguments);
        };
        b.pool = function (a) {
          a = new b(a);
          b.pool_.push(a);
        };
        b.push = function (a) {
          if (a.onDispose) a.onDispose();
          b.pool_.push(a);
        };
        b.prototype.remove = function () {
          b.push(this);
        };
        b.prototype.onInit = b.prototype.onInit || function () {};
        b.prototype.onDispose = b.prototype.onDispose || function () {};
      },
      empty() {
        for (let b = 0; b < a.length; b++) a[b].pool_ = [];
      }
    };
  }();
  X.shared.pools.PoolType = function () {};
  X.shared.pools.PoolType.onInit = function () {};
  X.shared.pools.PoolType.onDispose = function () {};
  X.shared.pools.PoolType.remove = function () {};
  X.Constants = {
    INITIAL_COUNTDOWN: 40,
    TIME_PER_LEVEL: 20,
    LESS_TIME_PER_CYCLE: 5,
    COUNTDOWN_TRACK_LENGTH: 60,
    COUNTDOWN_TRACK_MAX_X: 150,
    COUNTDOWN_FLASH: 10,
    SPAWNER_VELOCITY: 300,
    SPHERE_RADIUS: 19,
    SPHERE_RESPAWN_TIMER: 3.5,
    MAX_ANGLE: 9,
    ANGULAR_ACCELERATION: 360,
    MAX_ANGULAR_VELOCITY: 50,
    GEAR_SPEED: 3,
    GRAVITY: 300,
    PHYSICS_SCALE: .01,
    MIN_PHYSICS_FPS: .02,
    TUTORIAL_ARROW_TIMEOUT: 5E3,
    LEVELS: [{
      board: "easy",
      balls: [{
        x: -200
      }]
    }, {
      board: "easy",
      balls: [{
        x: -200
      }, {
        x: -250
      }]
    }, {
      board: "easy",
      balls: [{
        x: 100
      }, {
        x: 50
      }, {
        x: 0
      }, {
        x: -50
      }, {
        x: -100
      }, {
        x: -150
      }, {
        x: -200
      }, {
        x: -250
      }, {
        x: -300
      }]
    }, {
      board: "board2",
      balls: [{
        x: -250
      }, {
        x: 250
      }]
    }, {
      board: "board2",
      balls: [{
        x: 250
      }, {
        x: -250
      }, {
        x: 250
      }]
    }, {
      board: "board3",
      balls: [{
        x: -250
      }, {
        x: 150
      }]
    }, {
      board: "slideTight",
      balls: [{
        x: -250
      }]
    }, {
      board: "board4",
      balls: [{
        x: -250
      }, {
        x: -200
      }, {
        x: -150
      }]
    }, {
      board: "board4",
      balls: [{
        x: 250
      }, {
        x: 250
      }, {
        x: 250
      }, {
        x: 250
      }, {
        x: 250
      }, {
        x: 250
      }]
    }, {
      board: "board4",
      balls: [{
        x: 250
      }, {
        x: 250
      }, {
        x: 250
      }, {
        x: -200
      }, {
        x: -250
      }]
    }, {
      board: "board5",
      balls: [{
        x: -270
      }, {
        x: -270
      }, {
        x: -270
      }]
    }, {
      board: "board6",
      balls: [{
        x: -270
      }, {
        x: 250
      }, {
        x: 290
      }, {
        x: -270
      }]
    }, {
      board: "board7",
      balls: [{
        x: 0
      }]
    }, {
      board: "board7",
      balls: [{
        x: -340
      }, {
        x: -100
      }, {
        x: 0
      }, {
        x: 170
      }, {
        x: 300
      }, {
        x: 300
      }]
    }, {
      board: "board8",
      balls: [{
        x: 300
      }, {
        x: 100
      }, {
        x: 50
      }, {
        x: -250
      }]
    }, {
      board: "board10",
      balls: [{
        x: -230
      }, {
        x: -270
      }]
    }, {
      board: "board10",
      balls: [{
        x: -230
      }, {
        x: -270
      }, {
        x: 250
      }, {
        x: 250
      }, {
        x: 250
      }]
    }],
    BOARDS: {
      easy: {
        sticks: [[-125, -124, 500, 0, !1], [125, 40, 500, 0, !0], [-220, 166, 300, 12, !1]]
      },
      board2: {
        sticks: [[-260, -132, 250, 6, !1], [228, -132, 300, 0, !0], [-24, -28, 356, 180, !0], [253, 65, 280, 186, !0], [-226, 156, 300, 0, !1]]
      },
      board3: {
        sticks: [[-278, -127, 200, 12, !1], [140, -85, 215, 0, !1], [-125, -4, 195, 0, !0], [310, 38, 190, 8, !0], [-250, 100, 300, 180, !0], [217, 134, 300, 180, !1]]
      },
      board4: {
        sticks: [[-215, -153, 284, 0, !1], [239, -177, 340, 175, !1], [-29, -90, 310, 180, !1], [-285, -20, 260, 8, !1], [222, 24, 150, 170, !1], [-128, 80, 275, 0, !0], [-250, 160, 350, 180, !0], [250, 195, 310, 0, !0]]
      },
      board5: {
        sticks: [[-128, -144, 525, 177, !0], [144, -62, 494, 180, !1], [-255, -6, 320, 0, !1], [-30, 90, 440, 177, !0], [225, 167, 340, 180, !0]]
      },
      board6: {
        sticks: [[-227, -148, 285, 4, !1], [280, -183, 252, 180, !1], [83, -73, 490, 0, !0], [-197, -6, 190, 180, !1], [-96, 96, 624, 180, !0], [227, 164, 360, 170, !1]]
      },
      board7: {
        sticks: [[-72, -193, 383, 180, !1], [-10, -80, 498, 0, !1], [-223, -15, 356, 180, !1], [306, -2, 180, 170, !1], [32, 100, 554, 0, !0], [-238, 176, 360, 170, !0]]
      },
      board8: {
        sticks: [[300, -175, 226, 180, !1], [-286, -90, 250, 8, !1], [96, -83, 306, 180, !1], [-128, 38, 210, 0, !0], [-240, 138, 326, 180, !0], [308, 58, 200, 0, !0], [193, 142, 244, 166, !1]]
      },
      board9: {
        sticks: [[-216, -168, 296, 180, !0], [238, -168, 320, 172, !1], [-44, -54, 308, 180, !1], [0, 67, 400, 0, !1], [-230, 138, 300, 190, !1], [240, 170, 300, 0, !0]]
      },
      board10: {
        sticks: [[-288, -146, 180, 0, !1], [208, -142, 400, 6, !0], [50, -48, 460, 190, !1], [252, 124, 334, 180, !0]]
      },
      board11: {
        sticks: [[-288, -146, 180, 0, !1], [208, -142, 400, 6, !0], [50, -48, 460, 190, !1], [-256, -16, 300, 180, !1], [-124, 96, 298, 0, !0], [-224, 162, 332, 180, !1], [252, 124, 334, 180, !0]]
      },
      slideTight: {
        sticks: [[-250, -100, 300, 0, !1], [0, 0, 450, 163, !1], [220, 150, 350, 163, !1]]
      }
    }
  };
  var Z = X.Constants;
  X.shared.Scoreboard = Pa;
  function nb(a, b) {
    a = Z ? Z[a] : void 0;
    return +a === a ? a : b;
  }
  function Pa(a, b, n) {
    this.game = a;
    this.initialCountdown_ = nb("INITIAL_COUNTDOWN", 60);
    this.levels = n || 0;
    this.score = this.level = 0;
    this.countdown = this.initialCountdown_;
    this.losing = !1;
    this.lastSeconds = NaN;
    this.announceTimeout_ = 0;
  }
  Pa.prototype.reset = function () {
    this.restart();
    this.score = this.level = 0;
  };
  Pa.prototype.restart = function () {
    this.lastSeconds = NaN;
    this.countdown = this.initialCountdown_;
    this.losing = !1;
    this.announce_();
  };
  Pa.prototype.onFrame = function (a) {
    this.countdown -= a;
    const b = Math.ceil(this.countdown);
    b !== this.lastSeconds && (this.lastSeconds = b, 0 < a && (0 > this.countdown && (this.countdown = 0, this.game.gameover()), a = nb("COUNTDOWN_FLASH", 10), a = b <= a && 0 !== b, this.losing !== a && (this.losing = a, 0 < b && window.santaApp.fire("sound-trigger", a ? "game_hurry_up" : "game_hurry_up_end"))), this.announce_());
  };
  Pa.prototype.addScore = function (a) {
    a && (this.score += a, this.announce_());
  };
  Pa.prototype.setLevel = function (a) {
    this.level !== a && (this.level = a, this.announce_());
  };
  Pa.prototype.addTime = function (a) {
    a && (this.countdown += a, this.announce_());
  };
  Pa.prototype.announce_ = function () {
    window.clearTimeout(this.announceTimeout_);
    this.announceTimeout_ = window.setTimeout(() => {
      window.santaApp.fire("game-score", {
        score: this.score,
        level: this.level + 1,
        maxLevel: this.levels,
        time: this.lastSeconds || this.countdown
      });
    }, 1);
  };
  function ob(a) {
    "string" === typeof a && (a = a.split(/\s+/g));
    return a.filter(Boolean);
  }
  X.shared.Tutorial = class {
    constructor(a) {
      this._tutorials = ob(a);
      this._dismissed = new Set();
    }
    start() {
      window.santaApp.fire("tutorial-queue", this._tutorials);
    }
    off(a, ...b) {
      a = ob(a).concat(b).filter(a => {
        if (this._dismissed.has(a)) return !1;
        this._dismissed.add(a);
        return !0;
      });
      a.length && window.santaApp.fire("tutorial-dismiss", a);
    }
    dispose() {}
  };
  X.Platform = function (a) {
    this.board = a;
    this.elem = $('<div class="platform"></div>');
    this.caneElem = $('<div class="platform-cane"><div class="platform-cane-hook"></div></div>').appendTo(this.elem);
    this.shadowElem = $('<div class="platform-shadow"><div class="platform-shadow-hook"></div></div>').appendTo(this.elem);
  };
  X.shared.pools.mixin(X.Platform);
  X.Platform.prototype.onInit = function (a, b, n, m, p) {
    this.createStick2(a, b, n, m, p);
    p = p ? -1 : 1;
    this.caneElem.css("transform", "scaleX(" + p + ") rotate(" + m + "deg)");
    this.shadowElem.css("transform", "translate(2px, 8px) scaleX(" + p + ") rotate(" + m + "deg)");
    this.elem.css({
      transform: "translate(" + (a - n / 2) + "px, " + b + "px)",
      width: n
    }).appendTo(this.board.elem);
  };
  X.Platform.prototype.onDispose = function () {
    this.elem.remove();
  };
  X.Platform.prototype.createStick2 = function (a, b, n, m, p) {
    var g = X.Constants.PHYSICS_SCALE,
      y = 1 / 180 * Math.PI,
      h = 8 * g,
      w = 35 * g,
      O = 90 < m && 270 > m;
    a *= g;
    b *= g;
    n *= g;
    m *= y;
    p && (m *= -1);
    y = new U.Transform();
    y.position = new U.Vec2(a, b);
    y.R.Set(p ? -m : m);
    p && (y.R.col1.x *= -1, y.R.col2.x *= -1);
    b = new U.Vec2(0, 0);
    p = n / 2;
    O && (a = w / 2, b.x += a, p -= a);
    b = U.Math.MulX(y, b);
    a = new U.PolygonShape();
    a.SetAsOrientedBox(p, h, b, m);
    this.board.boardBody.CreateFixture2(a).SetUserData("cone");
    O ? (m = new U.Vec2(-n / 2 + w, -w + h), m = U.Math.MulX(y, m), a = new U.CircleShape(w), a.SetLocalPosition(m)) : (O = new U.Vec2(-n / 2 + h, -w), O = U.Math.MulX(y, O), a.SetAsOrientedBox(h, w - h, O, m), this.board.boardBody.CreateFixture2(a).SetUserData("cone"), n = new U.Vec2(-n / 2 + 2 * h + w / 2, 2 * -w + 2 * h - g), n = U.Math.MulX(y, n), a.SetAsOrientedBox(w / 2, h, n, m));
    this.board.boardBody.CreateFixture2(a).SetUserData("cone");
  };
  X.Board = function (a, b) {
    this.game = a;
    this.elem = b;
    this.bigGearLeft = this.game.elem.find(".gearBig--left");
    this.smallGearLeft = this.game.elem.find(".gearSmall--left");
    this.bigGearRight = this.game.elem.find(".gearBig--right");
    this.smallGearRight = this.game.elem.find(".gearSmall--right");
    this.isRotating = !1;
    this.angle = 0;
    this.currentBoard = null;
    this.platforms = [];
    this.boardBody = null;
    for (a = 0; 10 > a; a++) X.Platform.pool(this);
  };
  X.Board.prototype.reset = function () {
    this.boardBody && (this.boardBody.SetAngularVelocity(0), this.boardBody.SetAngle(0));
  };
  X.Board.prototype.switchToLevel = function (a) {
    this.reset();
    if (a.board !== this.currentBoard) {
      this.currentBoard = a.board;
      this.platforms.forEach(function (a) {
        a.remove();
      });
      this.platforms = [];
      this.boardBody && this.game.boxWorld.DestroyBody(this.boardBody);
      var b = new U.BodyDef();
      b.userData = "board";
      b.type = U.Body.b2_kinematicBody;
      b.position.Set(6, 4.5);
      this.boardBody = this.game.boxWorld.CreateBody(b);
      a = Z.BOARDS[a.board];
      b = 0;
      for (var n; n = a.sticks[b]; b++) n = X.Platform.pop.apply(X.Platform, [this].concat(n)), this.platforms.push(n);
    }
  };
  X.Board.prototype.update = function (a) {
    if (this.boardBody) {
      var b = Number(this.game.controls.tilt) || 0;
      this.game.controls.isRightDown && (b += 90);
      this.game.controls.isLeftDown && (b -= 90);
      b = Math.min(Z.MAX_ANGLE, Math.max(-Z.MAX_ANGLE, b));
      var n = this.boardBody.GetAngularVelocity() / Math.PI * 180,
        m = this.boardBody.GetAngle() / Math.PI * 180,
        p = n / Z.ANGULAR_ACCELERATION,
        g = Math.abs(b - m);
      n = .01 > g ? 0 : g > Math.abs(n * p) ? Math.min(X.Constants.MAX_ANGULAR_VELOCITY, Math.max(-X.Constants.MAX_ANGULAR_VELOCITY, n + (b > m ? 1 : -1) * Z.ANGULAR_ACCELERATION * a)) : n > X.Constants.ANGULAR_ACCELERATION * a ? n - X.Constants.ANGULAR_ACCELERATION * a : n < -Z.ANGULAR_ACCELERATION * a ? n + X.Constants.ANGULAR_ACCELERATION * a : b - m;
      this.boardBody.SetAngularVelocity(n / 180 * Math.PI);
    }
  };
  X.Board.prototype.render = function () {
    if (this.boardBody) {
      var a = .4 < Math.abs(this.boardBody.GetAngularVelocity());
      this.isRotating !== a && (this.isRotating = a, window.santaApp.fire("sound-trigger", a ? "gb_box_turn_start" : "gb_box_turn_stop"));
      a = this.boardBody.GetAngle();
      var b = -a * X.Constants.GEAR_SPEED,
        n = a * X.Constants.GEAR_SPEED * 1.7;
      this.elem.css("transform", "translateZ(0) rotate(" + a + "rad)");
      this.bigGearLeft.css("transform", "translateZ(0) rotate(" + (b - .104719755) + "rad)");
      this.smallGearLeft.css("transform", "translateZ(0) rotate(" + (n + .366519143) + "rad)");
      this.bigGearRight.css("transform", "translateZ(0) rotate(" + (b + .0872664626) + "rad)");
      this.smallGearRight.css("transform", "translateZ(0) rotate(" + (n + .34906585) + "rad)");
    }
  };
  X.Controls = function (a) {
    this.game = a;
    this.tutorial = a.tutorial;
    this.isDesktopish_ = !X.shared.utils.touchEnabled;
    this.lastSensorTilt_ = this.landscapeSign_ = 0;
    this.iosPermissionRequested_ = !1;
    this.onKeyDown_ = this.onKeyDown_.bind(this);
    this.onKeyUp_ = this.onKeyUp_.bind(this);
    this.onDeviceOrientation_ = this.onDeviceOrientation_.bind(this);
    this.onTouchStart_ = this.onTouchStart_.bind(this);
    this.onTouchEnd_ = this.onTouchEnd_.bind(this);
    this.ensureIosPermission_ = this.ensureIosPermission_.bind(this);
    $(window).on("keydown.gumball", this.onKeyDown_);
    $(window).on("keyup.gumball", this.onKeyUp_);
    $(window).on("deviceorientation.gumball", this.onDeviceOrientation_);
    $(window).on("touchstart.gumball", this.onTouchStart_);
    $(window).on("touchend.gumball touchcancel.gumball", this.onTouchEnd_);
    $(window).on("click.gumball touchend.gumball", this.ensureIosPermission_);
  };
  X.Controls.prototype.isRightDown = !1;
  X.Controls.prototype.isLeftDown = !1;
  X.Controls.prototype.tilt = 0;
  X.Controls.prototype.touchActive = !1;
  X.Controls.prototype.ensureIosPermission_ = function () {
    if (!this.iosPermissionRequested_) {
      var a = window.DeviceOrientationEvent;
      if (a && "function" === typeof a.requestPermission) {
        this.iosPermissionRequested_ = !0;
        var b = this;
        a.requestPermission().then(function (a) {
          "granted" === a ? ($(window).off("deviceorientation.gumball", b.onDeviceOrientation_), $(window).on("deviceorientation.gumball", b.onDeviceOrientation_)) : b.iosPermissionRequested_ = !1;
        })["catch"](function () {
          b.iosPermissionRequested_ = !1;
        });
      }
    }
  };
  X.Controls.prototype.getScreenAngle_ = function (a) {
    if ("number" === typeof a && !isNaN(a)) return (Math.round(a) % 360 + 360) % 360;
    a = 0;
    var b = window.screen && window.screen.orientation;
    b && "number" === typeof b.angle ? a = b.angle : "number" === typeof window.orientation ? a = window.orientation : window.innerWidth > window.innerHeight && (a = 90);
    return (Math.round(a) % 360 + 360) % 360;
  };
  X.Controls.prototype.computeTiltDegrees_ = function (a, b, n) {
    var m = Math.PI / 180;
    a *= m;
    b = Math.sin(b * m) * Math.cos(a);
    m = -Math.sin(a);
    a = window.innerWidth > window.innerHeight;
    n = this.getScreenAngle_(n);
    a || 90 === n || 270 === n ? (90 === n ? this.landscapeSign_ = 1 : 270 === n ? this.landscapeSign_ = -1 : -.3 > b ? this.landscapeSign_ = 1 : .3 < b ? this.landscapeSign_ = -1 : 0 === this.landscapeSign_ && (this.landscapeSign_ = 1), n = -m * this.landscapeSign_) : 180 === n ? n = -b : (this.landscapeSign_ = 0, n = b);
    n = Math.max(-1, Math.min(1, n));
    return 180 / Math.PI * Math.asin(n);
  };
  X.Controls.prototype.onDeviceOrientation_ = function (a) {
    a = a.originalEvent || a;
    if (null != a.gamma && null != a.beta) {
      var b = !1 === a.isTrusted || "undefined" !== typeof CustomEvent && a instanceof CustomEvent;
      if (!this.isDesktopish_ || b) {
        var n = Date.now();
        if (!b) this.lastNativeOrientMs_ = n;else if (this.lastNativeOrientMs_ && 250 > n - this.lastNativeOrientMs_) return;
        this.iosPermissionRequested_ = !0;
        a = this.computeTiltDegrees_(Number(a.beta), Number(a.gamma), a.screenAngle);
        this.lastSensorTilt_ = Number(a.toFixed(1));
        this.touchActive || (this.tilt = this.lastSensorTilt_, !this.tiltStarted && 2 < Math.abs(this.tilt) && (this.tutorial.off("device-tilt"), this.tiltStarted = !0));
      }
    }
  };
  X.Controls.prototype.onKeyDown_ = function (a) {
    37 === a.keyCode ? this.isLeftDown = !0 : 39 === a.keyCode && (this.isRightDown = !0);
    this.arrowPressed || 37 !== a.keyCode && 39 !== a.keyCode || (this.tutorial.off("keys-leftright"), this.tutorial.off("spacenav-leftright"), this.arrowPressed = !0);
  };
  X.Controls.prototype.onKeyUp_ = function (a) {
    37 === a.keyCode ? this.isLeftDown = !1 : 39 === a.keyCode && (this.isRightDown = !1);
  };
  X.Controls.prototype.setDirectionFromTouch = function (a) {
    this.isRightDown = this.isLeftDown = !1;
    a < window.innerWidth / 2 ? (this.tilt = -15, this.isLeftDown = !0) : (this.tilt = 15, this.isRightDown = !0);
  };
  X.Controls.prototype.onTouchStart_ = function (a) {
    a = a.originalEvent || a;
    a.touches && a.touches.length && (this.touchActive = !0, this.setDirectionFromTouch(a.touches[0].clientX), this.touchStarted || (this.tutorial.off("device-tilt"), this.touchStarted = !0));
  };
  X.Controls.prototype.onTouchEnd_ = function (a) {
    var b = a.originalEvent || a;
    "touchcancel" !== a.type && b.touches && 0 < b.touches.length ? (this.setDirectionFromTouch(b.touches[0].clientX), this.touchActive = !0) : (this.tilt = this.lastSensorTilt_ || 0, this.isRightDown = this.isLeftDown = this.touchActive = !1);
  };
  X.Spawner = function (a, b) {
    this.game = a;
    this.elem = b;
    this.performSpawn_ = this.performSpawn_.bind(this);
    this.goToNextSpawn_ = this.goToNextSpawn_.bind(this);
    this.queue = [];
    this.isSpawning_ = !1;
    this.spawnGen_ = this.animFallbackTimer_ = this.spawnTimer_ = 0;
    this.reset();
  };
  X.Spawner.prototype.reset = function () {
    this.spawnGen_++;
    this.x = 600;
    this.queue = [];
    this.isSpawning_ = !1;
    this.spawnTimer_ && (window.clearTimeout(this.spawnTimer_), this.spawnTimer_ = 0);
    this.animFallbackTimer_ && (window.clearTimeout(this.animFallbackTimer_), this.animFallbackTimer_ = 0);
    this.elem.off("animationend.spawner");
    this.elem.removeClass("toggle-lever");
    this.render();
  };
  X.Spawner.prototype.spawnSphere = function (a) {
    this.queue.push(a);
    this.isSpawning_ || this.goToNextSpawn_();
  };
  X.Spawner.prototype.goToNextSpawn_ = function () {
    var a = this.queue[0];
    if (a) {
      this.isSpawning_ = !0;
      var b = Math.abs(a.initialX - this.x);
      if (1 > b) this.performSpawn_();else {
        var n = this.x;
        Y.step(b / X.Constants.SPAWNER_VELOCITY, function (b) {
          this.x = n + (a.initialX - n) * b;
        }.bind(this), this.performSpawn_);
      }
    } else this.isSpawning_ = !1;
  };
  X.Spawner.prototype.performSpawn_ = function () {
    var a = this.queue.shift();
    if (a) {
      a.spawn();
      window.santaApp.fire("sound-trigger", "gb_new_ball");
      this.elem.off("animationend.spawner");
      this.elem.removeClass("toggle-lever");
      var b = this,
        n = this.spawnGen_;
      this.spawnTimer_ = window.setTimeout(function () {
        b.spawnTimer_ = 0;
        if (b.spawnGen_ === n) {
          var a = !1,
            p = function () {
              a || b.spawnGen_ !== n || (a = !0, b.animFallbackTimer_ && (window.clearTimeout(b.animFallbackTimer_), b.animFallbackTimer_ = 0), b.elem.off("animationend.spawner"), b.elem.removeClass("toggle-lever"), b.goToNextSpawn_());
            };
          b.elem.on("animationend.spawner", p);
          b.animFallbackTimer_ = window.setTimeout(p, 800);
          b.elem.addClass("toggle-lever");
        }
      }, 100);
    } else this.isSpawning_ = !1, console.debug("performSpawn_ without queue");
  };
  X.Spawner.prototype.render = function () {
    this.elem.css("transform", "translate3d(" + this.x + "px, 0, 0)");
  };
  X.Sphere = function (a) {
    X.Sphere.counter = X.Sphere.counter % 6 + 1;
    this.game = a;
    this.elem = $('<div class="sphere hidden" />').addClass("sphere--" + X.Sphere.counter);
    this.ballBody = null;
    this.dead = this.collided = !1;
    this.initialX = null;
    this.soundFrameCounter = 0;
    this.elem.appendTo(this.game.spheresElem);
  };
  X.Sphere.counter = 0;
  X.shared.pools.mixin(X.Sphere);
  X.Sphere.prototype.onInit = function (a) {
    this.dead = !1;
    this.initialX = a;
    this.respawns = 0;
    a = new U.BodyDef();
    a.type = U.Body.b2_dynamicBody;
    a.userData = this;
    a.active = !1;
    this.ballBody = this.game.boxWorld.CreateBody(a);
    a = new U.FixtureDef();
    a.userData = "sphere";
    a.shape = new U.CircleShape(Z.SPHERE_RADIUS * Z.PHYSICS_SCALE);
    a.density = 1;
    a.restitution = .2;
    this.ballBody.CreateFixture(a);
  };
  X.Sphere.prototype.onDispose = function () {
    this.game.boxWorld.DestroyBody(this.ballBody);
    this.ballBody.SetUserData(null);
    this.dead = !0;
    this.elem.css("transform", "");
    this.elem.addClass("hidden");
  };
  X.Sphere.prototype.spawn = function () {
    this.elem.removeClass("hidden");
    this.respawnTimer = !1;
    this.ballBody.SetPositionAndAngle(new U.Vec2((this.initialX + Math.random()) * Z.PHYSICS_SCALE, 0), 0);
    this.ballBody.SetLinearVelocity(new U.Vec2(0, 0));
    this.ballBody.SetAngularVelocity(0);
    this.ballBody.SetActive(!0);
  };
  X.Sphere.prototype.update = function (a) {
    this.collided && this.processCollision_();
    !1 !== this.respawnTimer && (this.respawnTimer -= a, 0 > this.respawnTimer && this.ballBody.IsActive() && this.shouldRespawn_());
  };
  X.Sphere.prototype.render = function () {
    var a = this.ballBody.GetPosition(),
      b = this.ballBody.GetAngle();
    this.elem.css("transform", "translate3d(" + a.x / Z.PHYSICS_SCALE + "px, " + a.y / Z.PHYSICS_SCALE + "px, 0) rotate(" + b.toFixed(6) + "rad)");
    0 === this.soundFrameCounter && this.updateSound_();
    this.soundFrameCounter = (this.soundFrameCounter + 1) % 3;
  };
  X.Sphere.prototype.updateSound_ = function () {
    for (var a = this.ballBody.GetContactList(), b = !1; a && !b;) b = a.other.GetUserData(), b = a.contact.IsTouching() && ("board" === b || "floor" === b), a = a.next;
    a = Math.min(1, Math.abs(this.ballBody.GetLinearVelocity().x) / 2);
    !1 === b && (a = 0);
    window.santaApp.fire("sound-trigger", {
      name: "gb_ball_rolling",
      args: [a]
    });
  };
  X.Sphere.prototype.processCollision_ = function () {
    if ("oob" === this.collided) this.shouldRespawn_();else if ("funnel" === this.collided) {
      window.santaApp.fire("sound-trigger", "gb_ball_into_machine");
      var a = this.ballBody.GetPosition();
      this.game.hitTarget(this, 100 * a.x, 100 * a.y);
      X.Sphere.push(this);
    }
    this.collided = !1;
  };
  X.Sphere.prototype.shouldRespawn_ = function () {
    window.santaApp.fire("sound-trigger", "gb_ballfallout");
    this.respawns++;
    this.ballBody.SetActive(!1);
    this.game.spawner.spawnSphere(this);
  };
  X.Sphere.prototype.onContact = function (a) {
    if ("oob" === a || "funnel" === a) this.collided = a;
    "target" === a && window.santaApp.fire("sound-trigger", "gb_ball_bounce");
    "floor" === a && (this.respawnTimer = Z.SPHERE_RESPAWN_TIMER);
  };
  X.Game = function (a) {
    this.elem = $(a);
    this.boardElem = this.elem.find(".gameboard");
    this.spheresElem = this.elem.find(".spheres");
    this.bgElem = this.elem.find(".bg");
    this.viewElem = this.elem.find(".scene");
    this.spawner = new X.Spawner(this, this.elem.find(".ceiling-pipe"));
    this.ballsRemaining = this.elem.find(".js-balls-remaining");
    this.ballsAvailable = this.elem.find(".js-balls-available");
    this.scoreboard = new X.shared.Scoreboard(this, this.elem.find(".board"), X.Constants.LEVELS.length);
    this.gameoverView = new X.shared.Gameover(this, this.elem.find(".gameover"));
    this.levelUp = new X.shared.LevelUp(this, this.elem.find(".levelup"), this.elem.find(".levelup--number"));
    this.tutorial = new X.shared.Tutorial("device-tilt keys-leftright spacenav-leftright");
    this.controls = new X.Controls(this);
    this.spheres = [];
    this.hidden = this.paused = this.isPlaying = !1;
    this.scale = 1;
    this.debug = !!location.search.match(/[?&]debug=true/);
    this.gameStartTime = +new Date();
    this.createBoxWorld_();
    this.board = new X.Board(this, this.boardElem);
    this.onFrame_ = this.onFrame_.bind(this);
    this.bumpLevel_ = this.bumpLevel_.bind(this);
    this.watchSceneSize_();
    this.preloadSpheres_();
  };
  X.Game.prototype.preloadSpheres_ = function () {
    for (var a = 0; 10 > a; a++) X.Sphere.pool(this);
  };
  X.Game.prototype.createBoxWorld_ = function () {
    this.boxWorld = new U.World(new U.Vec2(0, 20), !1);
    if (this.debug) {
      var a = $("<canvas>").css({
          position: "absolute",
          zIndex: 100,
          left: "50%",
          top: "50%",
          margin: "-450px 0 0 -600px"
        }).attr({
          width: 1200,
          height: 900
        }).appendTo(this.viewElem),
        b = new U.DebugDraw();
      b.SetSprite(a[0].getContext("2d"));
      b.SetDrawScale(100);
      b.SetFillAlpha(.5);
      b.SetFlags(U.DebugDraw.e_shapeBit);
      this.boxWorld.SetDebugDraw(b);
    }
    a = new U.BodyDef();
    a.type = U.Body.b2_staticBody;
    a.userData = "floor";
    a.position.Set(6, 4.5);
    this.staticBody = this.boxWorld.CreateBody(a);
    a = new U.FixtureDef();
    a.shape = new U.PolygonShape();
    a.userData = "floor";
    a.shape.SetAsOrientedBox(4, .08, new U.Vec2(-5.21, 3.04));
    this.staticBody.CreateFixture(a);
    a.shape.SetAsOrientedBox(4, .08, new U.Vec2(5.21, 3.04));
    this.staticBody.CreateFixture(a);
    a.userData = null;
    a.shape.SetAsArray([new U.Vec2(-1.21, 3.12), new U.Vec2(-1.21, 2.61), new U.Vec2(-.94, 3.12)]);
    this.staticBody.CreateFixture(a);
    a.shape.SetAsArray([new U.Vec2(1.21, 3.12), new U.Vec2(.94, 3.12), new U.Vec2(1.21, 2.61)]);
    this.staticBody.CreateFixture(a);
    a.userData = "funnel";
    a.shape.SetAsOrientedBox(2.3, .08, new U.Vec2(0, 3.38));
    this.staticBody.CreateFixture(a);
    a.userData = "oob";
    a.shape.SetAsOrientedBox(.08, 4, new U.Vec2(-6.6, 0));
    this.staticBody.CreateFixture(a);
    a.shape.SetAsOrientedBox(.08, 4, new U.Vec2(6.6, 0));
    this.staticBody.CreateFixture(a);
    this.boxWorld.SetContactListener({
      BeginContact: function (a) {
        if (a = this.getInterestingData(a)) a[0].onContact(a[1].GetUserData());
      },
      EndContact: function () {},
      PreSolve: function () {},
      PostSolve: function (a, b) {
        .3 > b.normalImpulses[0] || (a = (a = this.getInterestingData(a)) && a[1].GetUserData(), "floor" !== a && "cone" !== a || window.santaApp.fire("sound-trigger", {
          name: "gb_ball_bounce",
          args: [b.normalImpulses[0]]
        }));
      },
      getInterestingData: function (a) {
        var b = a.GetFixtureA().GetBody().GetUserData();
        if (b && b instanceof X.Sphere) return [b, a.GetFixtureB()];
        if ((b = a.GetFixtureB().GetBody().GetUserData()) && b instanceof X.Sphere) return [b, a.GetFixtureA()];
      }
    });
  };
  X.Game.prototype.onFrame_ = function () {
    if (this.isPlaying) {
      var a = +new Date() / 1E3,
        b = Math.min(1, a - this.lastFrame);
      this.lastFrame = a;
      this.update(b);
      this.spawner.render();
      this.board.render();
      this.spheres.forEach(function (a) {
        a.render();
      });
      this.scoreboard.onFrame(b);
      this.debug && this.boxWorld.DrawDebugData();
      this.requestId = window.requestAnimationFrame(this.onFrame_);
    }
  };
  X.Game.prototype.update = function (a) {
    for (; 1E-4 < a;) {
      var b = Math.min(a, X.Constants.MIN_PHYSICS_FPS);
      Y.onFrame(b);
      this.board.update(b);
      this.boxWorld.Step(b, 10);
      for (var n = 0, m; m = this.spheres[n]; n++) m.update(b), m.dead && this.spheres.splice(n--, 1);
      a -= b;
    }
  };
  X.Game.prototype.bumpLevel_ = function () {
    this.level++;
    var a = Math.floor(this.level / X.Constants.LEVELS.length),
      b = X.Constants.LEVELS[this.level % X.Constants.LEVELS.length];
    0 < this.level && window.santaApp.fire("sound-trigger", "gb_level_up");
    var n = X.Constants.TIME_PER_LEVEL;
    n -= Math.min(20, a * X.Constants.LESS_TIME_PER_CYCLE);
    this.scoreboard.setLevel(this.level);
    this.scoreboard.addTime(n);
    this.board.switchToLevel(b);
    this.remainingBalls = this.availableBalls = b.balls.length;
    this.ballsAvailable.css("transform", "translateZ(0) scaleX(0)");
    this.ballsRemaining.css("transform", "translateZ(0) scaleX(" + this.remainingBalls / 10 + ")");
    Y.after(1, function () {
      b.balls.forEach(function (a) {
        a = X.Sphere.pop(this, 600 + a.x);
        this.spawner.spawnSphere(a);
        this.spheres.push(a);
      }, this);
    }.bind(this));
  };
  X.Game.prototype.hitTarget = function (a) {
    this.remainingBalls--;
    this.ballsAvailable.css("transform", "translateZ(0) scaleX(" + (this.availableBalls - this.remainingBalls) / 10 + ")");
    this.scoreboard.addScore(50 * Math.max(1, this.level + 1 - a.respawns));
    0 === this.remainingBalls && (this.level === Z.LEVELS.length - 1 ? this.gameover() : this.levelUp.show(this.level + 2, this.bumpLevel_));
  };
  X.Game.prototype.start = function () {
    this.restart();
    this.tutorial.start();
    window.santaApp.fire("sound-trigger", "gb_game_start");
  };
  X.Game.prototype.restart = function () {
    this.spheres.forEach(function (a) {
      a.remove();
    });
    this.spheres = [];
    this.level = (+(location.search.match(/[?&]level=(\d+)/) || [])[1] || 1) - 2;
    this.paused = !1;
    Y.reset();
    this.spawner.reset();
    this.board.reset();
    this.scoreboard.reset();
    this.bumpLevel_();
    window.santaApp.fire("sound-ambient", "music_start_ingame");
    window.santaApp.fire("sound-trigger", "gb_game_start");
    window.santaApp.fire("analytics-track-game-start", {
      gameid: "gumball"
    });
    this.unfreezeGame();
  };
  X.Game.prototype.freezeGame = function () {
    this.isPlaying = !1;
    this.elem.addClass("frozen");
  };
  X.Game.prototype.unfreezeGame = function () {
    this.isPlaying || (this.elem.removeClass("frozen").focus(), this.isPlaying = !0, this.lastFrame = +new Date() / 1E3, this.requestId = window.requestAnimationFrame(this.onFrame_));
  };
  X.Game.prototype.gameover = function () {
    this.freezeGame();
    this.gameoverView.show();
    window.santaApp.fire("sound-trigger", "gb_game_over");
    window.santaApp.fire("sound-trigger", "music_ingame_gameover");
    window.santaApp.fire("analytics-track-game-over", {
      gameid: "gumball",
      score: this.scoreboard.score,
      level: this.level,
      timePlayed: new Date() - this.gameStartTime
    });
  };
  X.Game.prototype.pause = function () {
    this.paused = !0;
    this.freezeGame();
  };
  X.Game.prototype.resume = function () {
    this.paused = !1;
    this.unfreezeGame();
  };
  X.Game.prototype.setScale = function (a, b, n) {
    this.scale = a;
    this.viewElem.css({
      transform: "scale(" + a + ")",
      width: b / a + "px",
      height: n / a + "px"
    });
  };
  X.Game.prototype.watchSceneSize_ = function () {
    function a() {
      var a = window.innerWidth,
        m = window.innerHeight - window.santaApp.headerSize,
        p = 900 > a ? a / 900 : 1;
      p = 640 > m ? Math.min(m / 640, p) : p;
      b.setScale(p, a, m);
    }
    var b = this;
    a();
    $(window).on("resize.gumball", a);
  };
  X.Game.prototype.dispose = function () {
    this.isPlaying && window.santaApp.fire("analytics-track-game-quit", {
      gameid: "gumball",
      timePlayed: new Date() - this.gameStartTime,
      level: this.level
    });
    this.freezeGame();
    window.cancelAnimationFrame(this.requestId);
    $(window).off(".gumball");
    $(document).off(".gumball");
    this.levelUp.dispose();
    this.tutorial.dispose();
    X.shared.pools.empty();
  };
  _globalExport = X.Game;
}).call(self);
var Game = _globalExport;
sceneApi.preload.sounds('gb_load_sounds', 40);
sceneApi.preload.images('img/board.svg', 'img/bowl.svg', 'img/cane-shadow.svg', 'img/cane.svg', 'img/logo.svg', 'img/panel.svg', 'img/sphere.svg', 'img/toppipe-hand.svg', 'img/toppipe.svg', 'img/wheelbig.svg', 'img/wheelsmall.svg', 'img/windows.png');
sceneApi.config({
  sound: [],
  orientation: 'landscape',
  pause: true,
  tilt: true
});
const game = new Game(document.getElementById('module-gumball'));
sceneApi.addEventListener('pause', ev => game.pause());
sceneApi.addEventListener('resume', ev => game.resume());
sceneApi.addEventListener('restart', ev => game.restart());
sceneApi.ready(async () => {
  game.start();
});